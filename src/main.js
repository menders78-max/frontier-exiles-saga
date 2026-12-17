import * as T from 'three'
import { Game, dispose, clock } from './game.js'
import { actor } from './models.js'
import { createEnvironment, pbrTextures } from './textures.js'
import { initial, add, items, factor, profiles, take, pay, craft } from './inventory.js'
import { people } from './inhabitants.js'
import { Sound } from './audio.js'
import { read, store, validate, download, key } from './save.js'
import { icon, btn, small, esc, $, title, help, tabs, inventory, equipment, skillView, crafting, mapView, paintMap, talk, storage, sellPrice, repairCost, hud } from './interface.js'

const screen = $('screen'), view = $('view'), file = $('file'), audio = new Sound()
const defaults = { profile: 'Ausgewogen', volume: 0.45, sensitivity: 1, detail: 'Hoch', showFps: false }
const options = { ...defaults, ...read(key + '-settings') }
audio.set(options.volume)

// Character customization state (Nordic, Oriental/Desert, and Frontier appearances!)
const look = { body: 'm', culture: 'nordic', hair: '#39241d', style: 'knot', skin: '#c48f68', cloth: '#394f52' }
const presets = {
  nordM: { name: 'Torvald', body: 'm', culture: 'nordic', style: 'braids', hair: '#8b5a36', skin: '#e8c1a0', cloth: '#394f52' },
  nordF: { name: 'Runa', body: 'f', culture: 'nordic', style: 'braids', hair: '#c9a66b', skin: '#f0cbb0', cloth: '#455940' },
  desM: { name: 'Tariq', body: 'm', culture: 'desert', style: 'wrap', hair: '#201b18', skin: '#a66e49', cloth: '#7d5f3c' },
  desF: { name: 'Soraia', body: 'f', culture: 'desert', style: 'long', hair: '#201b18', skin: '#bd875f', cloth: '#713832' }
}
const colors = {
  hair: ['#1f1a18', '#39241d', '#8b4930', '#c3a16a', '#bbb7a9', '#5a3a22'],
  skin: ['#f3c7a2', '#db9d75', '#bd875f', '#a66e49', '#87543a', '#543324'],
  cloth: ['#394f52', '#71423b', '#455940', '#7d5f3c', '#333b4d', '#49423a']
}

const select = (id, label, arr, val) => '<label>' + label + '<select id="' + id + '">' + arr.map(([k, t]) => '<option value="' + k + '" ' + (val === k ? 'selected' : '') + '>' + t + '</option>').join('') + '</select></label>'
const profileSelect = () => select('profile', 'Überleben', Object.keys(profiles).map(n => [n, n]), active ? g.s.profile : options.profile)

let recapture = false, releasing = false, charName = 'Runa'
let renderer, g, mode = 'title', active = false, first = false, preview, turn = 0.25, targetTurn = 0.25
let dragging = false, dragX = 0
let last = 0, acc = 0, dirty = true, lockPending = false
let fpsFrames = 0, fpsTimer = 0, fpsDisplay = ''

const ui = {
  audio, show, note, save, selection: 0,
  float(p, t) {
    const v = p.clone(); v.y += 1.9; v.project(g.cam)
    if (v.z > 1) return
    const el = document.createElement('span'); el.textContent = t
    el.style.left = (50 + 50 * v.x) + '%'; el.style.top = (50 - 50 * v.y) + '%'
    $('floats').append(el); setTimeout(() => el.remove(), 850)
  }
}
if (__TEST__) window.test = { ui, get g() { return g }, get mode() { return mode }, get renderer() { return renderer }, start, act, look }

function note(t, seconds = 3) {
  const n = document.createElement('div')
  n.textContent = t; $('notes').append(n)
  if ($('notes').children.length > 4) $('notes').firstChild.remove()
  setTimeout(() => n.remove(), seconds * 1000)
}

function save(loud = true) {
  if (!active) return
  const ok = store(g.snapshot())
  if (loud || !ok) note(ok ? 'Spiel lokal gespeichert' : 'Speicher nicht verfügbar · bitte exportieren')
}

function graphics() {
  if (!renderer) {
    renderer = new T.WebGLRenderer({ canvas: view, alpha: true, antialias: true, powerPreference: 'high-performance' })
    renderer.toneMapping = T.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.08
    renderer.outputColorSpace = T.SRGBColorSpace
  }
  const low = options.detail === 'Niedrig', med = options.detail === 'Mittel'
  renderer.shadowMap.enabled = !low
  renderer.shadowMap.type = low || med ? T.PCFShadowMap : T.PCFSoftShadowMap
  const pr = low ? 0.75 : Math.min(devicePixelRatio, med ? 1.0 : 1.25)
  renderer.setPixelRatio(pr)
  renderer.setSize(innerWidth, innerHeight, false)
  if (g) {
    g.setDetail(options.detail)
    g.resize()
  }
  dirty = true
}

// Dramatic Dark-Fantasy Character Turntable Preview Studio
function refreshPreview() {
  if (!preview) {
    const scene = new T.Scene(), camera = new T.PerspectiveCamera(31, 1, 0.05, 30)
    scene.environment = createEnvironment(renderer)
    scene.environmentIntensity = 0.95

    scene.add(new T.HemisphereLight(0xd9e6f6, 0x3b2d22, 0.95))
    const keyLight = new T.DirectionalLight(0xffdcb2, 3.1)
    keyLight.position.set(2.8, 4.2, 3.8)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.set(1024, 1024)
    keyLight.shadow.bias = -0.0004
    const rimLight = new T.DirectionalLight(0x7cb0f2, 2.4)
    rimLight.position.set(-3.2, 3.2, -3.5)
    const warmBounce = new T.PointLight(0xff9244, 2.2, 7)
    warmBounce.position.set(1.6, 0.7, 1.8)
    scene.add(keyLight, rimLight, warmBounce)

    // Carved ancient dark-basalt dais pedestal with subtle cyan Frontier rune ring
    const pedestal = new T.Group()
    const tex = pbrTextures()
    const stoneMat = new T.MeshStandardMaterial({
      map: tex.ruinStone.map, normalMap: tex.ruinStone.normalMap, normalScale: new T.Vector2(0.8, 0.8),
      roughnessMap: tex.ruinStone.roughnessMap, roughness: 0.88, metalness: 0.06, color: 0x454947
    })
    const topDisk = new T.Mesh(new T.CylinderGeometry(0.46, 0.52, 0.10, 28), stoneMat)
    topDisk.position.y = -0.05; topDisk.receiveShadow = true
    const baseDisk = new T.Mesh(new T.CylinderGeometry(0.58, 0.64, 0.08, 28), stoneMat)
    baseDisk.position.y = -0.13; baseDisk.receiveShadow = true
    const ring = new T.Mesh(
      new T.TorusGeometry(0.41, 0.008, 8, 48).rotateX(Math.PI / 2),
      new T.MeshStandardMaterial({ color: 0x6ce8dc, emissive: 0x20ccb8, emissiveIntensity: 1.1, roughness: 0.25 })
    )
    ring.position.y = 0.004
    pedestal.add(topDisk, baseDisk, ring)
    scene.add(pedestal)

    preview = { scene, camera, pedestal }
  }
  if (preview.model) { preview.scene.remove(preview.model); dispose(preview.model) }
  preview.model = actor('player', look)
  preview.scene.add(preview.model)
}

function createPage() {
  const swatches = (id, name) => '<div class="swatch"><span>' + name + '</span>' + colors[id].map((c, j) => '<button data-act="color:' + id + ':' + c + '" aria-label="' + name + ' ' + (j + 1) + '" style="background:' + c + '" class="' + (look[id] === c ? 'picked' : '') + '"></button>').join('') + '</div>'
  return '<section class="panel creation"><h2>Deine Figur</h2>' +
    '<div class="presets">' +
    btn('preset:nordM', 'Nord · M') + btn('preset:nordF', 'Nord · W') +
    btn('preset:desM', 'Wüste · M') + btn('preset:desF', 'Wüste · W') +
    '</div>' +
    '<label>Name<input id="name" maxlength="24" autocomplete="off" value="' + esc(charName) + '"></label>' +
    select('body', 'Körper', [['m', 'Kräftig (Männlich)'], ['f', 'Schlank (Weiblich)']], look.body) +
    select('culture', 'Erscheinung', [['nordic', 'Nordisch (Nordland)'], ['desert', 'Wüstenkultur (Sonnenlande)'], ['frontier', 'Grenzgänger (Klassisch)']], look.culture) +
    select('style', 'Frisur', [['knot', 'Haarknoten'], ['long', 'Lang'], ['short', 'Kurz'], ['braids', 'Nordische Zöpfe'], ['wrap', 'Wüsten-Wickeltuch'], ['bald', 'Kahl']], look.style) +
    swatches('hair', 'Haarfarbe') + swatches('skin', 'Hautton') + swatches('cloth', 'Gewandung') +
    profileSelect() +
    (read() ? '<small>Ein neuer Anfang ersetzt deinen lokalen Spielstand.</small>' : '') +
    btn('begin', 'Reise beginnen', 'Compass', 'prime') + btn('back', 'Zurück', 'ArrowLeft') +
    '</section><div class="rotate">' + small('left', 'Links drehen', 'ChevronLeft') + '<span>Ziehen zum Drehen</span>' + small('right', 'Rechts drehen', 'ChevronRight') + '</div>'
}

function optionsPage() {
  const range = (k, t, min, max) => '<label>' + t + '<input type="range" min="' + min + '" max="' + max + '" step=".05" id="' + k + '" value="' + options[k] + '"></label>'
  return profileSelect() +
    select('detail', 'Grafikprofil', [['Hoch', 'Hoch (Volles PBR & Effekte)'], ['Mittel', 'Mittel (Ausgewogen)'], ['Niedrig', 'Niedrig (Reduziert)']], options.detail) +
    range('sensitivity', 'Mausempfindlichkeit', 0.2, 2.4) +
    range('volume', 'Lautstärke', 0, 1) +
    '<label>FPS-Anzeige<input type="checkbox" id="showFps" ' + (options.showFps ? 'checked' : '') + '></label>' +
    '<p><b>Hoch</b> aktiviert PBR-Beleuchtung, weiche Schatten, Bloom und atmosphärische Farbabstimmung (optimiert für 60+ FPS bei 2560×1440). <b>Mittel</b> und <b>Niedrig</b> reduzieren Schatten, Vegetation und Effekte für leichtere Systeme.</p>' +
    btn('back', 'Zurück', 'ArrowLeft', 'prime')
}

function savesPage() {
  const s = read()
  return (s ? '<article>' + icon('Save', 26) + '<div><strong>' + esc(s.name) + '</strong><small>' + clock(s.hour) + ' · ' + Math.floor(s.time / 60) + ' Minuten</small></div>' + btn('load', 'Laden') + '</article>'
    : '<p>Noch kein lokaler Spielstand. Wähle eine exportierte JSON-Datei oder beginne ein neues Spiel.</p>') +
    (active ? btn('save', 'Lokal speichern', 'Save') : '') +
    btn('import', 'Spielstand importieren', 'Upload') +
    (s || active ? btn('export', active ? 'Aktuelles Spiel exportieren' : 'Spielstand exportieren', 'Download') : '') +
    btn('back', 'Zurück', 'ArrowLeft')
}

function panel(t, body, wide = false) {
  return '<section class="panel ' + (wide ? 'wide' : '') + '"><header><h2>' + t + '</h2>' + small('back', 'Schließen', 'X') + '</header><div class="inside">' + body + '</div></section>'
}

function page() {
  const s = g?.s
  if (tabs[mode]) {
    let body
    switch (mode) {
      case 'bag': body = inventory(ui); break
      case 'character': body = equipment(s); break
      case 'skills': body = skillView(s); break
      case 'craft': body = crafting(g, false); break
      case 'build': body = crafting(g, true); break
      case 'map': body = mapView(g); break
    }
    return panel('<nav>' + Object.entries(tabs).map(([m, [t, i, k]]) => btn(m, t + ' <kbd>' + k + '</kbd>', i, m === mode ? 'active' : '')).join('') + '</nav>', body, true)
  }
  switch (mode) {
    case 'title': return title(read(), options.volume)
    case 'new': return createPage()
    case 'loading': return '<div class="loading">' + icon('Compass', 44) + '<h2>Das Grenzland erwacht …</h2></div>'
    case 'settings': return panel('Einstellungen', optionsPage())
    case 'help': return panel('Steuerung', help(first), true)
    case 'saves': return panel('Spielstände', savesPage())
    case 'talk': return panel(people[ui.npc].name + ' · ' + people[ui.npc].role, talk(ui), true)
    case 'chest': return panel('Lagertruhe', storage(ui), true)
    case 'dead': return '<section class="panel"><h2>Gefallen</h2><p>Deine Ausrüstung bleibt erhalten.</p>' + btn('respawn', s.bed ? 'Am Schlafplatz erwachen' : 'Am Wanderpfad erwachen', 'Heart', 'prime') + '</section>'
    case 'pause': return panel('Pause', btn('resume', 'Weiterspielen', 'Play', 'prime') + btn('save', 'Spiel speichern', 'Save') + btn('saves', 'Spielstände', 'FolderOpen') + btn('help', 'Steuerung', 'BookOpen') + btn('settings', 'Einstellungen', 'Settings') + btn('quit', 'Speichern & Hauptmenü', 'Compass'))
  }
  return ''
}

function refresh(retain = true) {
  const top = retain ? screen.querySelector('.inside')?.scrollTop : 0
  screen.innerHTML = page()
  if (top) screen.querySelector('.inside').scrollTop = top
  if (mode === 'map') paintMap(g)
}

function show(next) {
  const prev = mode; mode = next
  if (next === 'new') {
    try { graphics(); turn = targetTurn = 0.22; refreshPreview() } catch (e) {
      console.error(e); mode = next = 'title'
      note('WebGL 2 erforderlich. Bitte Hardwarebeschleunigung aktivieren.', 8)
    }
  }
  recapture = false
  if (next !== 'play') {
    if (prev === 'play') { g.resetInput(); g.cancel() }
    releaseMouse()
  } else {
    first = false; last = performance.now(); acc = 1
    lock()
  }
  document.body.dataset.page = next
  document.body.classList.toggle('ingame', active)
  $('hud').hidden = next !== 'play'
  if (next === 'bag') ui.selection = 0
  refresh(false); dirty = true
}

function releaseMouse() {
  if (document.pointerLockElement && !releasing) { releasing = true; document.exitPointerLock() }
}

function lock() {
  if (document.pointerLockElement || lockPending || releasing) return
  lockPending = true
  try {
    view.requestPointerLock()?.catch(() => { lockPending = false })
  } catch { lockPending = false }
  setTimeout(() => lockPending = false, 600)
}

async function start(s, isNew = false) {
  show('loading')
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  try {
    graphics()
    if (!g) { g = ui.g = new Game(renderer, ui); g.setDetail(options.detail) }
    g.load(s); active = true; g.render()
    first = isNew
    if (isNew) save(false)
    show(s.hp <= 0 ? 'dead' : isNew ? 'help' : 'pause')
  } catch (e) {
    console.error(e); active = false; show('title')
    note('Welt konnte nicht geladen werden · ' + e.message, 8)
  }
}

function back() {
  if (['loading', 'title', 'dead'].includes(mode)) return
  if (mode === 'play' && g.buildType) { g.cancel(); return }
  if (!active) return show('title')
  if (mode === 'play') return show('pause')
  show(!first && ['settings', 'help', 'saves'].includes(mode) ? 'pause' : 'play')
}

function act(command) {
  const [id, k, c] = command.split(':'), s = g?.s, bag = s?.bag, i = bag?.[ui.selection]
  if (tabs[id] || ['new', 'settings', 'help', 'saves'].includes(id)) return show(id)
  switch (id) {
    case 'back': return back()
    case 'sound': options.volume = options.volume ? 0 : 0.45; audio.set(options.volume); store(options, key + '-settings'); audio.play('event'); break
    case 'full': (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => note('Vollbild ist hier nicht verfügbar.')); return
    case 'left': targetTurn -= 0.58; return
    case 'right': targetTurn += 0.58; return
    case 'preset': {
      const p = presets[k]
      if (!p) return
      charName = p.name
      Object.assign(look, { body: p.body, culture: p.culture, style: p.style, hair: p.hair, skin: p.skin, cloth: p.cloth })
      refreshPreview()
      refresh(false)
      return
    }
    case 'color':
      look[k] = c
      screen.querySelectorAll('[data-act^="color:' + k + ':"]').forEach(b => b.classList.toggle('picked', b.dataset.act === command))
      refreshPreview(); return
    case 'begin': {
      const nm = $('name')?.value.trim() || charName || 'Runa'
      charName = nm
      return start(initial(nm, { ...look }, options.profile), true)
    }
    case 'resume': return show('play')
    case 'quit': save(false); active = false; show('title'); return
    case 'respawn': g.respawn(); return show('play')
    case 'save': save(); break
    case 'load': try { return start(validate(read())) } catch { note('Spielstand ist nicht lesbar.'); return }
    case 'import': file.value = ''; file.click(); return
    case 'export': download(active ? g.snapshot() : read()); return
    case 'select': ui.selection = +k; break
    case 'use': g.consume(i); ui.selection = Math.min(ui.selection, bag.length - 1); break
    case 'repair': if (pay(bag, repairCost(i))) { i.dur = i.max; g.xp(5, 6); ui.selection = bag.indexOf(i) } break
    case 'upgrade': if (pay(bag, { relic: 1 })) { i.q = Math.min(100, i.q + 25); i.max = i.dur = Math.round(items[i.id].dur * factor(i.q)); g.xp(5, 20); ui.selection = bag.indexOf(i) } break
    case 'make': {
      const d = items[k]
      if (d.station && !g.nearStation(d.station)) return
      if (craft(s, k)) { g.xp(5, 15); note(d.name + ' hergestellt'); audio.play('gather') }
      break
    }
    case 'part': g.cancel(); g.buildType = k; return show('play')
    case 'pin': { const { x, z } = g.place(k); s.pin = { x, z }; break }
    case 'unpin': s.pin = null; break
    case 'quest': {
      const npc = people[ui.npc]
      if (!s.quests[ui.npc]) s.quests[ui.npc] = 1
      else if (s.quests[ui.npc] === 1 && pay(bag, { [npc.want]: npc.amount })) {
        s.coins += 25; s.quests[ui.npc] = 2; note('Auftrag erfüllt · +25 Silber'); audio.play('event')
      } break
    }
    case 'buy': if (s.coins >= items[k].price) { s.coins -= items[k].price; add(bag, k, 1, 65) } break
    case 'sell': { const a = bag[k]; if (!a.equipped && take(bag, a)) s.coins += sellPrice(a); break }
    case 'in': case 'out': {
      const [src, dest] = id === 'in' ? [bag, ui.chest.storage] : [ui.chest.storage, bag]
      const a = src[k]; if (a.equipped) return
      add(dest, a.id, a.n, a.q, a.dur); src.splice(+k, 1); break
    }
  }
  refresh()
}

screen.onclick = e => {
  const b = e.target.closest('button')
  if (b) { audio.start(); audio.play('click'); act(b.dataset.act) }
  else if (e.target.id === 'ground') {
    const r = e.target.getBoundingClientRect()
    g.s.pin = { x: 270 * (e.clientX - r.left) / r.width - 135, z: 270 * (e.clientY - r.top) / r.height - 135 }
    refresh()
  }
}

screen.oninput = e => {
  const { id, value, checked } = e.target
  if (id === 'name') charName = value
  if (['body', 'style', 'culture'].includes(id)) { look[id] = value; refreshPreview() }
  if (id === 'slot' && value !== '') {
    const a = g.s.slots, index = +value, t = g.s.bag[ui.selection].id, old = a.indexOf(t)
    if (old >= 0) a[old] = a[index]; a[index] = t; refresh()
  }
  if (Object.hasOwn(defaults, id)) {
    options[id] = id === 'showFps' ? checked : ['volume', 'sensitivity'].includes(id) ? +value : value
    if (id === 'profile' && active) g.s.profile = value
    if (id === 'volume') audio.set(+value)
    if (id === 'detail' && renderer) graphics()
    store(options, key + '-settings')
  }
}

// Drag-to-rotate on the 3D character preview stage!
screen.onpointerdown = e => {
  if (mode === 'new' && !e.target.closest('.panel, button')) {
    dragging = true; dragX = e.clientX
  }
}
window.onpointermove = e => {
  if (dragging && mode === 'new') {
    targetTurn += (e.clientX - dragX) * 0.011
    dragX = e.clientX
  }
}
window.onpointerup = () => { dragging = false }

file.onchange = async () => {
  const f = file.files[0]; if (!f) return
  try {
    if (f.size > 5000000) throw Error()
    const s = validate(JSON.parse(await f.text()))
    await start(s); if (active) save()
  } catch { note('Import fehlgeschlagen · Passende Frontier-Datei wählen.', 5) }
}

document.onfullscreenchange = () => { if (mode === 'title') refresh() }
document.onpointerlockchange = () => {
  lockPending = false
  if (document.pointerLockElement) {
    if (mode !== 'play') releaseMouse()
    return
  }
  if (releasing) {
    releasing = false
    if (mode === 'play') lock()
    return
  }
  if (mode === 'play' && !__TEST__) {
    if (g.buildType) { g.cancel(); g.resetInput(); recapture = true; note('Bauen beendet · Klicken zum Steuern', 8); return }
    show('pause')
  }
}
document.onpointerlockerror = () => lockPending = false
window.onresize = () => { if (renderer) graphics() }
window.onblur = () => { if (mode === 'play' && !__TEST__) show('pause') }
window.onpagehide = () => save(false)

window.onkeydown = e => {
  const k = e.code
  if (k === 'Escape' && !e.repeat) { back(); return }
  if (!active || first || ['dead', 'loading'].includes(mode) || e.target.matches('input,select')) return
  const target = { Tab: 'craft', KeyB: 'build', KeyM: 'map', KeyC: 'character', KeyK: 'skills', KeyI: 'bag' }[k]
  if (target && (mode === 'play' || tabs[mode])) {
    e.preventDefault(); if (!e.repeat) { g.cancel(); show(mode === target ? 'play' : target) } return
  }
  if (mode !== 'play') return
  if (e.ctrlKey || ['Space', 'ControlLeft', 'ControlRight'].includes(k)) e.preventDefault()
  g.keys.add(k)
  if (e.repeat) return
  if (k === 'Space') g.leap()
  if (k.startsWith('Control')) g.dodge()
  if (k === 'KeyE' && !g.buildType) g.interact()
  if (k === 'KeyX') g.dismantle()
  if (k === 'KeyR' && g.buildType) g.build.rotate()
  if (/^Digit[1-8]$/.test(k)) g.quick(+k[5] - 1)
}
window.onkeyup = e => g?.keys.delete(e.code)
view.oncontextmenu = e => e.preventDefault()
view.onmousedown = e => {
  if (mode !== 'play') return
  audio.start(); lock()
  if (recapture) { recapture = false; return }
  if (e.button === 0) { g.left = true; g.held = 0 }
  if (e.button === 2) g.right = true
}
window.onmouseup = e => {
  if (mode !== 'play') return
  if (e.button === 0 && g.left) { g.left = false; g.strike(g.held > 0.4); g.held = 0 }
  if (e.button === 2) g.right = false
}
document.onmousemove = e => {
  if (mode !== 'play' || recapture) return
  const k = 0.0024 * options.sensitivity * (g.aim ? 0.58 : 1)
  g.s.yaw += e.movementX * k; g.s.pitch = T.MathUtils.clamp(g.s.pitch + e.movementY * k, -0.6, 1.15)
}
view.onwheel = e => { if (mode === 'play') g.distance = T.MathUtils.clamp(g.distance + Math.sign(e.deltaY) * 0.45, 1.7, 7) }

function frame(now) {
  requestAnimationFrame(frame)
  const dt = Math.max(0, Math.min(0.1, (now - last) / 1000)); last = now
  if (mode === 'new' && preview) {
    const { scene, camera, model, pedestal } = preview
    turn += (targetTurn - turn) * Math.min(1, dt * 10)
    camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix()
    camera.position.set(0, 1.08, 4.45); camera.lookAt(0, 0.90, 0)
    const offsetX = innerWidth / innerHeight * 0.52
    model.position.x = offsetX; pedestal.position.x = offsetX
    model.rotation.y = Math.PI + turn; pedestal.rotation.y = turn * 0.5
    model.userData.pose(now * 0.001, 0, 0, false, 0)
    renderer.render(scene, camera)
  } else if (active && mode === 'play') {
    let t = dt
    while (t > 0) { const step = Math.min(t, 0.03333); g.update(step); t -= step }
    audio.ambient(g.s); g.render()
    fpsFrames++; fpsTimer += dt
    if (fpsTimer >= 0.5) {
      fpsDisplay = options.showFps ? Math.round(fpsFrames / fpsTimer) + ' FPS' : ''
      fpsFrames = 0; fpsTimer = 0
    }
    if ((acc += dt) > 0.1) { $('hud').innerHTML = hud(g, fpsDisplay); acc = 0 }
    if (g.s.hp <= 0) show('dead')
  } else if (active && dirty) {
    g.camera(); g.render(); dirty = false
  }
}

show('title')
requestAnimationFrame(frame)
