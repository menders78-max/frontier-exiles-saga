import {
  Logs, Mountain, Wheat, Leaf, Anvil, Gem, Proportions, Beef, Cherry, Droplet, Drumstick, Diamond,
  Axe, Pickaxe, MoveUpRight, BowArrow, ArrowUpRight, Sword, Shield, Flame, Compass, Swords, Settings,
  BookOpen, Volume2, VolumeX, Maximize, Minimize, FolderOpen, ScrollText, Save, Play, ArrowLeft, X,
  Map, Backpack, Hammer, House, User, ChartNoAxesColumn, Footprints, Heart, Zap, Thermometer, Clock,
  CloudRain, Sun, Moon, CloudFog, Coins, Plus, ChevronRight, ChevronLeft, Download, Upload, Skull,
  Castle, Trees, Tent, Landmark, Waves, Flag, Bed, Box, DoorOpen, BrickWall, Fence, Grid2x2, Triangle,
  Layers, TreePine, Check, Navigation, MousePointer2
} from 'lucide'
import { items, skills, level, damage, protection, count, enough, recipes, quality } from './inventory.js'
import { parts } from './build.js'
import { people, incidents, enemies } from './inhabitants.js'
import { places, height, lakeDistance, trail } from './world.js'
import { dist, clock } from './game.js'

const icons = {
  Logs, Mountain, Wheat, Leaf, Anvil, Gem, Proportions, Beef, Cherry, Droplet, Drumstick, Diamond,
  Axe, Pickaxe, MoveUpRight, BowArrow, ArrowUpRight, Sword, Shield, Flame, Compass, Swords, Settings,
  BookOpen, Volume2, VolumeX, Maximize, Minimize, FolderOpen, ScrollText, Save, Play, ArrowLeft, X,
  Map, Backpack, Hammer, House, User, ChartNoAxesColumn, Footprints, Heart, Zap, Thermometer, Clock,
  CloudRain, Sun, Moon, CloudFog, Coins, Plus, ChevronRight, ChevronLeft, Download, Upload, Skull,
  Castle, Trees, Tent, Landmark, Waves, Flag, Bed, Box, DoorOpen, BrickWall, Fence, Grid2x2, Triangle,
  Layers, TreePine, Check, Navigation, MousePointer2
}

export const $ = id => document.getElementById(id)
export function icon(name, size = 20) {
  return '<svg aria-hidden="true" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">' + (icons[name] || Diamond).map(([tag, attr]) => '<' + tag + ' ' + Object.entries(attr).map(([a, b]) => a + '="' + b + '"').join(' ') + '/>').join('') + '</svg>'
}
export const esc = t => String(t).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
export const btn = (id, t, i = '', cls = '', disabled = false) => '<button data-act="' + id + '" class="' + cls + '" ' + (disabled ? 'disabled' : '') + '>' + (i ? icon(i) : '') + t + '</button>'
export const small = (id, t, i) => '<button class="round" title="' + t + '" aria-label="' + t + '" data-act="' + id + '">' + icon(i) + '</button>'
export const mark = '<svg class="mark" viewBox="0 0 300 48" fill="none" stroke="currentColor"><path d="M0 29H112L135 8 150 24 165 8 188 29H300M90 33H116L137 14M210 33H184L163 14M112 29H126L150 2 174 29H188M131 23L150 44 169 23"/><path fill="currentColor" d="M150 11L157 24 150 37 143 24Z M93 29l4 -3 4 3 -4 3Z M199 29l4 -3 4 3 -4 3Z"/></svg>'

export function title(saved, vol) {
  return '<section id="title"><header>' + mark + '<h1>Frontier</h1><h2>Exiles &amp; Saga</h2><i>The old world has fallen. Your story begins.</i></header><nav>' +
    (saved ? btn('load', 'Fortsetzen', 'Play', 'prime') : '') +
    btn('new', 'Neues Spiel', 'Swords', saved ? '' : 'prime') +
    btn('saves', 'Spiel laden', 'FolderOpen') +
    btn('settings', 'Einstellungen', 'Settings') +
    btn('help', 'Steuerung', 'BookOpen') +
    '</nav></section><footer><span>Visual Edition 0.2 · Einzelspieler-Demo (Koop noch nicht aktiv)</span><div>' +
    small('sound', vol ? 'Ton ausschalten' : 'Ton einschalten', vol ? 'Volume2' : 'VolumeX') +
    small('full', 'Vollbild', document.fullscreenElement ? 'Minimize' : 'Maximize') +
    '</div></footer>'
}

export const controls = [
  ['W A S D', 'Bewegen'], ['Maus', 'Umsehen'], ['Umschalt', 'Sprinten'], ['Leertaste', 'Springen'],
  ['Strg', 'Ausweichen'], ['E', 'Sammeln / Interagieren'], ['Linksklick', 'Angreifen / Platzieren'],
  ['Links halten, lösen', 'Schwerer Angriff'], ['Rechts halten', 'Blocken / Bogen zielen'],
  ['1 – 8', 'Schnellzugriff'], ['I', 'Inventar'], ['C', 'Charakter'], ['K', 'Fertigkeiten'],
  ['Tab', 'Handwerk'], ['B', 'Bauen'], ['R / X', 'Drehen / Abbauen'], ['M', 'Karte und Ereignisse'],
  ['Esc', 'Zurück / Pause']
]
export const tabs = {
  bag: ['Inventar', 'Backpack', 'I'],
  character: ['Charakter', 'User', 'C'],
  skills: ['Fertigkeiten', 'ChartNoAxesColumn', 'K'],
  craft: ['Handwerk', 'Hammer', 'Tab'],
  build: ['Bauen', 'House', 'B'],
  map: ['Karte', 'Map', 'M']
}

export function help(first) {
  return '<div class="controls">' + controls.map(([k, t]) => '<div><kbd>' + k + '</kbd>' + t + '</div>').join('') +
    '</div><p>Holz, Stein und Fasern findest du direkt am Weg. Sammle mit E, fertige ein Beil mit Tab und setze auf der Karte ein Ziel. Mit dem Mausrad änderst du die Kameradistanz.</p>' +
    btn('back', first ? 'Welt betreten' : 'Zurück', first ? 'Compass' : 'ArrowLeft', 'prime')
}

export const costText = (s, c) => Object.entries(c).map(([id, n]) => '<span class="' + (count(s.bag, id) < n ? 'bad' : '') + '">' + items[id].name + ' ' + count(s.bag, id) + '/' + n + '</span>').join(' · ')
const partIcon = { foundation: 'Layers', wall: 'BrickWall', frame: 'Fence', door: 'DoorOpen', window: 'Grid2x2', roof: 'Triangle', stairs: 'ChartNoAxesColumn', fire: 'Flame', bench: 'Hammer', forge: 'Anvil', chest: 'Box', bed: 'Bed' }
const perks = ['Mehr Schaden', 'Mehr Holz', 'Mehr Stein und Erz', 'Mehr Jagdbeute', 'Mehr Pflanzenertrag', 'Höhere Qualität', 'Mehr Material beim Abbau', 'Geringere Sprintkosten']
const stat = (key, val) => '<div class="stat"><span>' + key + '</span><strong>' + val + '</strong></div>'
const meter = (val, cls = '') => '<div class="meter ' + cls + '"><b style="width:' + Math.min(100, val) + '%"></b></div>'
const cash = s => '<div class="cash">' + icon('Coins') + s.coins + ' Silber</div>'
export const repairCost = () => ({ wood: 1, stone: 1 })

export function inventory(ui) {
  const s = ui.g.s
  const i = s.bag[ui.selection], d = items[i?.id]
  let detail = '<p>Wähle einen Gegenstand.</p>'
  if (i) {
    const action = d.slot ? i.equipped ? 'Ablegen' : 'Ausrüsten' : d.food || d.heal || d.drink ? 'Verwenden' : ''
    detail = '<div class="emblem">' + icon(d.icon, 46) + '</div><h3>' + d.name + '</h3><p>' + d.desc + '</p>' +
      stat('Qualität', i.q + ' / 100') + stat('Verkaufswert', sellPrice(i) + ' Silber') +
      (d.damage ? stat('Schaden', damage(i)) + stat('Reichweite', d.reach + ' m') : '') +
      (d.slot === 'body' ? stat('Schutz', protection(i) + ' %') : '') +
      (d.dur ? stat('Haltbarkeit', i.dur + ' / ' + i.max) : '') +
      (action ? btn('use', action, 'Check', 'prime', i.dur === 0) : '') +
      (d.dur && i.dur < i.max ? btn('repair', 'Reparieren · 1 Holz, 1 Stein', 'Hammer', '', !enough(s.bag, repairCost(i))) : '') +
      (d.dur && i.q < 100 ? btn('upgrade', 'Veredeln · 1 Herzsplitter', 'Gem', '', !count(s.bag, 'relic')) : '') +
      (action ? '<label>Schnellzugriff<select id="slot"><option value="">Platz wählen</option>' + s.slots.map((id, j) => '<option value="' + j + '" ' + (i.id === id ? 'selected' : '') + '>' + (j + 1) + ' · ' + items[id].name + '</option>').join('') + '</select></label>' : '')
  }
  return '<div class="split"><div>' + cash(s) + '<div class="grid">' + s.bag.map((a, j) => '<button data-act="select:' + j + '" class="' + (i === a ? 'active ' : '') + (a.equipped ? 'equipped' : '') + '">' + icon(items[a.id].icon, 28) + '<span>' + items[a.id].name + '</span><small>' + a.n + ' × &nbsp; Q ' + a.q + '</small></button>').join('') + '</div></div><aside>' + detail + '</aside></div>'
}

const cultureLabel = { nordic: 'Nordland', desert: 'Sonnenlande', frontier: 'Grenzland' }
export function equipment(s) {
  return '<div class="split"><div><h3>' + esc(s.name) + '</h3><p>' + (cultureLabel[s.look?.culture] || 'Grenzland') + ' · ' + s.profile + '</p>' +
    stat('Gesundheit', Math.ceil(s.hp)) + stat('Ausdauer', Math.ceil(s.stamina)) +
    stat('Sättigung', Math.ceil(s.food)) + stat('Wasser', Math.ceil(s.water)) +
    stat('Orte entdeckt', s.found.length + ' / ' + places.length) +
    stat('Ereignisse gemeistert', s.events.reduce((a, b) => a + b.wins, 0)) +
    '</div><aside><h3>Ausrüstung</h3>' +
    stat('Hand', items[s.hand?.id]?.name || 'Fäuste') +
    stat('Körper', s.body ? 'Lederrüstung' : 'Gewandung') +
    stat('Schaden', damage(s.hand)) +
    stat('Schutz', protection(s.body) + ' %') +
    btn('bag', 'Inventar', 'Backpack') + '</aside></div><h3>Aufträge</h3>' +
    Object.entries(s.quests).map(([id, v]) => stat(people[id].name, v === 2 ? 'Erledigt' : people[id].amount + ' × ' + items[people[id].want].name)).join('') +
    (Object.keys(s.quests).length ? '' : '<p>Sprich mit den Menschen in Grenzwacht.</p>')
}

export const skillView = s => '<p>Du lernst durch Übung. Alle 50 Erfahrungspunkte steigst du eine Stufe auf.</p><div class="skillgrid">' + skills.map((n, j) => '<div>' + stat(n, 'Stufe ' + level(s.xp[j])) + meter(s.xp[j] % 50 * 2) + '<small>' + s.xp[j] % 50 + ' / 50 EP · ' + perks[j] + '</small></div>').join('') + '</div>'

export function crafting(g, building) {
  const s = g.s
  return '<p>' + (building
    ? 'Fundament setzen, dann Wände, Rahmen, Tür und Dach einrasten. R dreht oder wechselt die Kante. Linksklick baut, Esc beendet. X baut den gewählten Typ ab. Ein Teil des Materials geht verloren.'
    : 'Die Qualität der Zutaten und dein Handwerk bestimmen das Ergebnis. In Grenzwacht stehen Werkbank und Schmiede bereit.') +
    '</p><div class="cards">' + (building ? Object.keys(parts) : recipes).map(id => {
      const d = building ? parts[id] : items[id], cost = d.cost, ok = enough(s.bag, cost), station = !d.station || g.nearStation(d.station)
      return '<article>' + icon(building ? partIcon[id] : d.icon, 28) + '<div><strong>' + (d.count ? d.count + ' × ' : '') + d.name + '</strong><small>' + costText(s, cost) + '</small>' + (building ? '' : '<small>' + d.desc + '</small>') + '</div>' +
        btn((building ? 'part:' : 'make:') + id, building ? (ok ? 'Bauen' : 'Vorschau') : !station ? parts[d.station].name + ' fehlt' : 'Herstellen' + (ok ? ' · Q ' + quality(s, cost) : ''), '', '', !building && (!ok || !station)) + '</article>'
    }).join('') + '</div>' + (!building ? btn('build', 'Baupläne und Stationen', 'House') : '')
}

export const sellPrice = i => Math.max(1, Math.floor(items[i.id].price * (0.35 + 0.005 * i.q) * (i.max ? i.dur / i.max : 1)))

export function talk(ui) {
  const s = ui.g.s, id = ui.npc, d = people[id], q = s.quests[id]
  return '<p class="quote">„' + d.line + '“</p><article>' + icon('ScrollText') + '<div><strong>' + d.amount + ' × ' + items[d.want].name + ' · 25 Silber</strong><small>Im Gepäck ' + count(s.bag, d.want) + '</small></div>' +
    btn('quest', q === 2 ? 'Erledigt' : q ? 'Abgeben' : 'Annehmen', '', '', q === 2 || q === 1 && count(s.bag, d.want) < d.amount) + '</article>' + cash(s) +
    (d.goods ? '<div class="trade"><div><h3>Kaufen · Q 65</h3>' + d.goods.map(k => btn('buy:' + k, items[k].name + '<b>' + items[k].price + '</b>', items[k].icon, '', s.coins < items[k].price)).join('') + '</div><div><h3>Verkaufen</h3>' + s.bag.map((i, j) => btn('sell:' + j, i.n + ' × ' + items[i.id].name + '<b>' + sellPrice(i) + '</b>', items[i.id].icon, '', i.equipped)).join('') + '</div></div>' : '')
}

export function storage(ui) {
  return '<p>Ein Klick verschiebt den ganzen Stapel.</p><div class="trade">' + [ui.g.s.bag, ui.chest.storage].map((bag, j) => '<div><h3>' + (j ? 'Truhe' : 'Gepäck') + '</h3>' + bag.map((i, k) => btn((j ? 'out:' : 'in:') + k, i.n + ' × ' + items[i.id].name + '<b>Q ' + i.q + '</b>', items[i.id].icon, '', i.equipped)).join('') + '</div>').join('') + '</div>'
}

const placeIcon = { village: 'Castle', start: 'Compass', forest: 'Trees', camp: 'Tent', ruins: 'Landmark', lake: 'Waves', meadow: 'Wheat', cave: 'Mountain' }
const coord = x => 50 + x / 2.7 + '%'
const pos = p => 'left:' + coord(p.x) + ';top:' + coord(p.z)
const duration = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0')

export function mapView(g) {
  const s = g.s
  return '<div class="maprow"><div id="map"><canvas id="ground" width="420" height="420"></canvas>' +
    places.map(p => '<button data-act="pin:' + p.id + '" style="' + pos(p) + '" class="' + (s.found.includes(p.id) ? 'seen' : '') + '">' + icon(placeIcon[p.id]) + '<span>' + p.name + '</span></button>').join('') +
    '<b style="' + pos(g.p) + ';transform:translate(-50%,-50%) rotate(' + (s.yaw - 0.785) + 'rad)">' + icon('Navigation', 21) + '</b>' +
    (s.pin ? '<i style="' + pos(s.pin) + '">' + icon('Flag') + '</i>' : '') +
    (s.bed ? '<i style="' + pos(s.bed) + '">' + icon('Bed') + '</i>' : '') +
    '</div><aside><h3>Grenzland</h3><p>Norden liegt oben. Klicke auf die Karte, um ein Ziel für den Kompass zu setzen.</p>' +
    (s.pin ? btn('unpin', 'Wegpunkt löschen', 'X') : '') + '<h3>Weltereignisse</h3>' +
    s.events.map((v, j) => '<div class="incident"><strong>' + incidents[j].name + '</strong><small>' + g.place(incidents[j].place).name + ' · ' + (v.active ? duration(v.end - s.time) : 'in ' + duration(v.next - s.time)) + '</small>' + (v.active ? '<p>' + incidents[j].goal + ' · ' + incidents[j].reward + '</p>' : '') + '</div>').join('') +
    '</aside></div>'
}

let chart
export function paintMap(g) {
  const ctx = $('ground').getContext('2d')
  if (!chart) {
    chart = ctx.createImageData(420, 420)
    for (let i = 0; i < 420 ** 2; i++) {
      const x = (i % 420 - 210) * 270 / 420, z = (Math.floor(i / 420) - 210) * 270 / 420
      const h = height(x, z), d = lakeDistance(x, z)
      const dark = Math.hypot(x + 55, z + 25) < 35 + 3 * Math.sin(z * 0.34) + 3 * Math.sin(x * 0.45) + 4 * Math.cos(x * 0.07 + z * 0.08)
      const shade = (height(x - 1, z - 1) - h) * 41 + Math.random() * 16 + (Math.floor(h * 1.6) % 2) * 6
      const color = d < 0 ? [38, 76, 86] : trail(x, z) < 1.1 ? [184, 155, 102] : dark ? [48, 66, 44] : [96 + h * 3, 92 + h * 3, 60 + h * 2]
      chart.data.set([...color.map(c => c + shade), 255], i * 4)
    }
  }
  ctx.putImageData(chart, 0, 0)
  const scale = 420 / 270
  ctx.save(); ctx.translate(210, 210); ctx.scale(scale, scale)
  for (const n of g.world.nodes) if (n.type === 'wood' && n.mesh.visible) {
    ctx.fillStyle = '#18261677'; ctx.beginPath()
    ctx.moveTo(n.x, n.z - 2.6); ctx.lineTo(n.x - 1.6, n.z + 1.3); ctx.lineTo(n.x + 1.6, n.z + 1.3); ctx.fill()
  }
  ctx.fillStyle = '#442a1d'
  for (const b of g.build.list) if (['foundation', 'fire', 'forge', 'bench'].includes(b.type)) ctx.fillRect(b.x - 2, b.z - 2, 4, 4)
  ctx.restore()
}

export function hud(g, fpsText = '') {
  const { s, p, focus: f, target: a } = g
  const labels = []
  function marker(angle, txt, cls = '') {
    const diff = Math.atan2(Math.sin(angle - s.yaw), Math.cos(angle - s.yaw))
    if (Math.abs(diff) < 1.48) labels.push('<b class="' + cls + '" style="left:' + (50 + diff * 33) + '%">' + txt + '</b>')
  }
  ;['N', 'NO', 'O', 'SO', 'S', 'SW', 'W', 'NW'].forEach((n, j) => marker(j * Math.PI / 4, n))
  const goal = s.pin || g.place('village')
  const bearing = Math.atan2(goal.x - p.x, p.z - goal.z)
  const delta = Math.atan2(Math.sin(bearing - s.yaw), Math.cos(bearing - s.yaw))
  const left = delta < -1.32, right = delta > 1.32
  marker(s.yaw + Math.max(-1.32, Math.min(1.32, delta)), (left ? '‹ ' : '') + icon(s.pin ? 'Flag' : 'Castle', 17) + ' ' + Math.round(dist(p, goal)) + ' m' + (right ? ' ›' : ''), 'poi')
  const status = [['Drumstick', Math.ceil(s.food) + '%', s.food < 18], ['Droplet', Math.ceil(s.water) + '%', s.water < 18], ['Thermometer', g.temp + '°', g.temp < 4]]
  const bars = '<div id="vitals"><strong>' + esc(s.name) + '</strong><div>' + icon('Heart', 16) + meter(s.hp, 'red') + Math.ceil(s.hp) + '</div><div>' + icon('Zap', 16) + meter(s.stamina, 'green') + Math.ceil(s.stamina) + '</div><div>' + status.map(([i, t, w]) => '<span class="' + (w ? 'bad' : '') + '">' + icon(i, 16) + t + '</span>').join('') + '</div></div>'
  const events = (s.food < 16 || s.water < 18 || g.temp < 4 ? '<div>Erholung eingeschränkt<small>' + (s.food < 16 ? 'Iss etwas. ' : '') + (s.water < 18 ? 'Trinke Wasser. ' : '') + (g.temp < 4 ? 'Suche Wärme.' : '') + '</small></div>' : '') + s.events.map((e, j) => e.active ? '<div>' + icon('Diamond', 14) + ' ' + incidents[j].name + ' · ' + duration(e.end - s.time) + '<small>' + g.place(incidents[j].place).name + ' · ' + incidents[j].goal + '</small></div>' : '').join('')
  const prompt = g.buildType ? '<strong>' + parts[g.buildType].name + '</strong> · ' + (g.plan?.valid ? 'Linksklick zum Bauen' : '<span class="bad">' + esc(g.plan?.reason || 'Platz suchen') + '</span>') + '<small>R Drehen &nbsp; X Abbauen &nbsp; Esc Beenden</small>' : f ? (!f.onlyRemove ? '<kbd>E</kbd> ' : '') + f.label + (f.b ? ' · X Abbauen' : '') : ''
  const hot = s.slots.map((id, j) => '<div class="' + (s.hand?.id === id ? 'selected ' : '') + (count(s.bag, id) ? '' : 'empty') + '"><small>' + (j + 1) + '</small>' + icon(items[id].icon, 24) + '<b>' + (items[id].dur ? '' : count(s.bag, id)) + '</b></div>').join('')
  return bars + '<div id="compass">' + labels.join('') + '</div><div id="events">' + icon(s.weather === 'rain' ? 'CloudRain' : s.weather === 'fog' ? 'CloudFog' : s.hour < 6 || s.hour > 19 ? 'Moon' : 'Sun', 17) + ' ' + clock(s.hour) + ' &nbsp; · &nbsp; M Karte' + (fpsText ? ' &nbsp; · &nbsp; ' + fpsText : '') + events + '</div>' +
    (a && !a.e.dead ? '<div id="target">' + enemies[a.e.type].name + ' · ' + a.e.hp + meter(a.e.hp / enemies[a.e.type].hp * 100, 'red') + '</div>' : '') +
    '<div id="aim" class="' + (g.held > 0.4 ? 'charged' : '') + '"></div><div id="prompt">' + prompt + '</div><div id="hot">' + hot + '</div><div id="hints">I Inventar &nbsp; Tab Handwerk &nbsp; B Bauen</div>' +
    (g.impact > 0 ? '<div class="impact"></div>' : '')
}
