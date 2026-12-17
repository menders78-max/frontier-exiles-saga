import * as T from 'three'
import { createWorld, places, height, lakeDistance } from './world.js'
import { createBuilding, parts } from './build.js'
import { actor } from './models.js'
import { items, add, train, use, wear, level, damage, profiles, pay, take, enough } from './inventory.js'
import { people, enemies, populate, hurt, updateActors } from './inhabitants.js'
import { createEnvironment, foliageTextures } from './textures.js'
import { PostFX } from './postfx.js'

export const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
export const clock = h => String(Math.floor(h)).padStart(2, '0') + ':' + String(Math.floor(h % 1 * 60)).padStart(2, '0')
const v = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z)

export function dispose(obj) {
  obj.traverse(m => {
    m.geometry?.dispose()
    if (m.material) for (const mat of [m.material].flat()) mat.dispose()
  })
}

export class Game {
  constructor(renderer, ui) {
    this.renderer = renderer; this.ui = ui
    this.scene = new T.Scene()
    this.scene.environment = createEnvironment(renderer)
    this.scene.environmentIntensity = 0.85

    this.cam = new T.PerspectiveCamera(56, innerWidth / innerHeight, 0.055, 680)
    this.world = createWorld(this.scene)
    this.build = createBuilding(this.scene, height, this.world.obstacles)
    this.postfx = new PostFX(renderer, this.scene, this.cam)

    this.p = v(); this.forward = v(); this.keys = new Set()
    // Warm flickering torch point light
    this.light = new T.PointLight(0xff9238, 0, 14, 1.45)
    this.scene.add(this.light)

    // Soft contact AO under the feet
    const pixels = new Uint8Array(64 * 64 * 4)
    for (let i = 0; i < 4096; i++) {
      const r = Math.hypot((i % 64 - 31.5) / 32, ((i >> 6) - 31.5) / 32)
      pixels.set([12, 10, 8, Math.round(156 * Math.max(0, 1 - r) ** 1.5)], i * 4)
    }
    const shade = new T.DataTexture(pixels, 64, 64); shade.needsUpdate = true
    this.contact = new T.Mesh(
      new T.PlaneGeometry(1.36, 0.96).rotateX(-Math.PI / 2),
      new T.MeshBasicMaterial({ map: shade, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })
    )
    this.scene.add(this.contact)

    // Lightweight impact / harvest / slash visual feedback pool
    this.fx = []
    this._fxGeo = new T.PlaneGeometry(0.14, 0.14)
    this._fxTex = foliageTextures().particle
    this._slashMesh = new T.Mesh(
      new T.RingGeometry(0.75, 1.38, 18, 1, -0.95, 1.9).rotateX(-Math.PI * 0.5),
      new T.MeshBasicMaterial({ color: 0xffe6b8, transparent: true, opacity: 0, side: T.DoubleSide, blending: T.AdditiveBlending, depthWrite: false })
    )
    this._slashMesh.visible = false
    this.scene.add(this._slashMesh)
    this.shake = 0

    this.blockers = []
    this.spatial = new Map()
    for (const o of this.world.obstacles) {
      const radius = o.r + 0.4
      for (let x = Math.floor((o.x - radius) / 8); x <= Math.floor((o.x + radius) / 8); x++) {
        for (let z = Math.floor((o.z - radius) / 8); z <= Math.floor((o.z + radius) / 8); z++) {
          const cell = x * 512 + z
          if (!this.spatial.has(cell)) this.spatial.set(cell, [])
          this.spatial.get(cell).push(o)
        }
      }
    }
    this.dispose = dispose
    this.bolts = []
  }

  setDetail(detail) {
    this.world.setDetail?.(detail)
    this.postfx.setDetail(detail)
    this.scene.environmentIntensity = detail === 'Niedrig' ? 0.55 : 0.85
  }

  resize() {
    this.postfx.resize()
  }

  spawnBurst(pos, color = 0xffcf78, count = 10) {
    const mat = new T.MeshBasicMaterial({
      map: this._fxTex, color, transparent: true, opacity: 0.9,
      blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide
    })
    for (let i = 0; i < count; i++) {
      const m = new T.Mesh(this._fxGeo, mat)
      m.position.copy(pos)
      m.position.x += (Math.random() - 0.5) * 0.35
      m.position.y += 0.25 + Math.random() * 0.65
      m.position.z += (Math.random() - 0.5) * 0.35
      const a = Math.random() * Math.PI * 2, spd = 1.2 + Math.random() * 2.6
      const vel = v(Math.cos(a) * spd, 1.4 + Math.random() * 2.2, Math.sin(a) * spd)
      this.scene.add(m)
      this.fx.push({ m, vel, life: 0.42 + Math.random() * 0.22, max: 0.55, sharedMat: i > 0 ? null : mat })
    }
  }

  place(id) { return places.find(p => p.id === id) }
  sound(k) { this.ui.audio.play(k) }
  note(t, d) { this.ui.note(t, d) }
  float(p, t) { this.ui.float(p, t) }
  xp(i, n) { const text = train(this.s, i, n); if (text) this.note(text, 4) }
  ground(x, z) { return this.build.floor(x, z) }

  load(s) {
    if (this.hero) {
      for (const m of [this.hero, ...this.actors.map(a => a.mesh), ...this.bolts.map(b => b.mesh)]) {
        this.scene.remove(m); dispose(m)
      }
    }
    this.bolts = []; this.cancel(); this.resetInput()
    this.s = s
    for (const slot of ['hand', 'body']) s[slot] = s.bag.find(i => i.equipped && items[i.id].slot === slot) || null
    this.hero = actor('player', s.look); this.scene.add(this.hero); this.equip()
    this.build.load(s.buildings)
    this.p.set(s.x, this.ground(s.x, s.z), s.z)
    this.hero.position.copy(this.p)
    this.hero.rotation.y = -s.yaw
    this.jump = this.roll = this.attack = this.delay = this.foot = this.impact = this.lastSave = this.lastPrompt = this.shake = 0
    this.rollDir = v(); this.exhausted = false
    this.distance = 4.5; this.temp = 17; this.target = null; this.focus = null
    for (const id of Object.keys(s.depleted)) if (!this.world.nodes[id]) delete s.depleted[id]
    this.world.nodes.forEach((n, j) => n.mesh.visible = !(s.depleted[j] && (s.depleted[j] > s.time || dist(this.p, n) < 1.3) || this.build.covers(n)))
    populate(this)
    this.camera()
    this.world.update(0, this.p, s.hour, s.weather, s.time)
    this.interactions()
  }

  snapshot() {
    return { ...this.s, x: this.p.x, z: this.p.z, hand: null, body: null, buildings: this.build.save() }
  }

  equip() {
    this.hero.userData.equip(this.s.hand?.id || null, !!this.s.body)
    this.light.intensity = this.s.hand?.id === 'torch' ? 18 : 0
  }

  wear(slot = 'hand', amount = 1) {
    const i = wear(this.s, slot, amount)
    if (i) { this.equip(); this.note(items[i.id].name + ' muss repariert werden.') }
  }

  consume(i) {
    if (!i) return
    const msg = use(this.s, i)
    if (msg) this.note(msg)
    else {
      this.sound('click')
      if (items[i.id].slot) this.equip()
      else this.note(items[i.id].name + ' verwendet')
    }
  }

  quick(j) {
    const s = this.s, id = s.slots[j]
    const i = s.bag.find(i => i.id === id && i.equipped) || s.bag.find(i => i.id === id && i.dur !== 0)
    if (i) this.consume(i)
    else this.note((items[id]?.name || 'Gegenstand') + ' fehlt · I für Inventar')
  }

  resetInput() { this.keys.clear(); this.left = this.right = this.block = this.aim = false; this.held = 0 }
  nearby(x, z) { return this.spatial.get(Math.floor(x / 8) * 512 + Math.floor(z / 8)) || [] }

  clearPath(a, b, offset = 1.05) {
    const steps = Math.max(1, Math.ceil(a.distanceTo(b) / 0.24))
    for (let i = 1; i <= steps; i++) {
      const k = i / steps, x = a.x + (b.x - a.x) * k, z = a.z + (b.z - a.z) * k, y = a.y + (b.y - a.y) * k + offset
      if (this.build.blocked(x, z, y) || height(x, z) > y) return false
      for (const o of this.nearby(x, z)) {
        if (o.mesh?.visible !== false && (x - o.x) ** 2 + (z - o.z) ** 2 < o.r ** 2 && height(o.x, o.z) + (o.high ?? 0.85) > y) return false
      }
    }
    return true
  }

  collides(x, z, y) {
    if (Math.abs(x) > 135 || Math.abs(z) > 135 || this.build.blocked(x, z, y)) return true
    for (const o of this.nearby(x, z)) {
      if (Math.abs(x - o.x) > o.r + 0.28 || o.mesh?.visible === false) continue
      if ((x - o.x) ** 2 + (z - o.z) ** 2 < (o.r + 0.28) ** 2) return true
    }
    return false
  }

  obscured(x, z, y) {
    for (const o of this.blockers) {
      if ((x - o.x) ** 2 + (z - o.z) ** 2 < (o.r + 0.1) ** 2 && y < height(o.x, o.z) + (o.high ?? 1)) return true
    }
    return this.build.blocked(x, z, y - 0.1)
  }

  camera() {
    const { s, p, cam } = this
    this.forward.set(Math.sin(s.yaw), 0, -Math.cos(s.yaw))
    const f = this.forward, side = this.aim ? 0.72 : 0.36
    const anchor = v(p.x - side * f.z, p.y + 1.48, p.z + side * f.x)
    const back = v(-f.x * Math.cos(s.pitch), Math.sin(s.pitch), -f.z * Math.cos(s.pitch))
    let r = this.aim ? 2.15 : this.distance
    this.blockers.length = 0
    for (const o of this.world.obstacles) {
      if (Math.abs(p.x - o.x) < r + o.r + 1 && Math.abs(p.z - o.z) < r + o.r + 1 && o.mesh?.visible !== false) this.blockers.push(o)
    }
    for (let d = 0.28; d < r; d += 0.22) {
      const x = anchor.x + back.x * d, z = anchor.z + back.z * d, y = anchor.y + back.y * d
      if (height(x, z) > y - 0.2 || this.obscured(x, z, y)) {
        r = Math.max(0.22, d - 0.24); break
      }
    }
    this.arm = r
    cam.position.copy(anchor).addScaledVector(back, r)
    if (this.shake > 0.001) {
      cam.position.x += (Math.random() - 0.5) * this.shake
      cam.position.y += (Math.random() - 0.5) * this.shake
    }
    cam.lookAt(anchor)
    cam.fov = this.aim ? 42 : 56; cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); cam.updateMatrixWorld()
    this.hero.visible = r > 1.1
    this.contact.position.copy(p); this.contact.position.y += 0.043
    this.contact.visible = !this.jump && p.y > 0 && this.hero.visible
    const dx = height(p.x + 0.2, p.z) - height(p.x - 0.2, p.z), dz = height(p.x, p.z + 0.2) - height(p.x, p.z - 0.2)
    this.contact.quaternion.setFromUnitVectors(v(0, 1, 0), v(-dx, 0.4, -dz).normalize())

    // Torch light positioned naturally near right hand with warm organic firelight flicker
    const torchOn = s.hand?.id === 'torch'
    if (torchOn) {
      const flk = 1 + 0.10 * Math.sin(s.time * 13.5) + 0.06 * Math.cos(s.time * 23.1)
      this.light.intensity = 17.5 * flk
      this.light.position.set(p.x + f.x * 0.42 - f.z * 0.28, p.y + 1.55, p.z + f.z * 0.42 + f.x * 0.28)
    } else {
      this.light.intensity = 0
    }
  }

  dodge() {
    if (this.s.stamina < 22 || this.roll || this.jump || this.attack) return
    this.rollDir.copy(this.direction())
    if (!this.rollDir.lengthSq()) this.rollDir.copy(this.forward)
    this.roll = 0.001; this.s.stamina -= 22; this.sound('swing')
  }

  leap() {
    if (this.s.stamina >= 10 && !this.roll && this.p.y <= this.ground(this.p.x, this.p.z) + 0.01) {
      this.jump = 6.2; this.s.stamina -= 10
    }
  }

  direction() {
    const k = this.keys, f = this.forward, a = k.has('KeyW') - k.has('KeyS'), b = k.has('KeyD') - k.has('KeyA')
    return v(f.x * a - f.z * b, 0, f.z * a + f.x * b).normalize()
  }

  move(dt) {
    const { p, s, keys } = this
    const dir = this.roll ? this.rollDir : this.direction()
    if (s.stamina <= 2) this.exhausted = true
    if (s.stamina > 25) this.exhausted = false
    const run = !this.exhausted && (keys.has('ShiftLeft') || keys.has('ShiftRight')) && s.stamina > 2 && !this.block && !this.aim
    const moving = dir.lengthSq() > 0
    const speed = this.roll ? 8 : (this.block || this.aim ? 2 : run ? 6.6 : 3.85) * (lakeDistance(p.x, p.z) < 0 ? 0.54 : 1)
    if (moving && run && !this.roll) s.stamina = Math.max(0, s.stamina - Math.max(9, 14 - (level(s.xp[7]) - 1)) * dt)
    else if (!this.roll && !this.attack && !this.block) s.stamina = Math.min(100, s.stamina + dt * (s.water < 18 ? 7 : 19) * (s.bless > 0 ? 1.4 : 1))
    const x = p.x + dir.x * speed * dt, z = p.z + dir.z * speed * dt
    if (!this.collides(x, p.z, p.y) && this.ground(x, p.z) < p.y + 0.65) p.x = x
    if (!this.collides(p.x, z, p.y) && this.ground(p.x, z) < p.y + 0.65) p.z = z
    this.jump -= 17 * dt; p.y += this.jump * dt
    const floor = this.ground(p.x, p.z)
    if (p.y <= floor) { p.y = floor; this.jump = 0 }
    if (moving && !this.jump && (this.foot -= dt) <= 0) { this.sound('step'); this.foot = run ? 0.27 : 0.4 }
    this.hero.position.copy(p)
    if (this.attack || this.block || this.aim || this.buildType || this.left) this.hero.rotation.y = -s.yaw
    else if (moving) {
      const targetRot = -Math.atan2(dir.x, -dir.z)
      const diff = Math.atan2(Math.sin(targetRot - this.hero.rotation.y), Math.cos(targetRot - this.hero.rotation.y))
      this.hero.rotation.y += diff * Math.min(1, dt * 13)
    }
    if (this.roll && (this.roll += dt / 0.5) >= 1) this.roll = 0
    this.hero.userData.pose(s.time, moving ? Math.min(1, speed / 6) : 0, this.attack, this.block || this.aim, this.roll)
  }

  strike(heavy = false) {
    if (this.buildType) { this.placePart(); return }
    if (this.roll || this.delay > 0 || this.block || this.attack) return
    const s = this.s, cost = heavy ? 23 : 10
    if (s.stamina < cost) return this.note('Zu erschöpft')
    const i = s.hand, def = items[i?.id], bow = i?.id === 'bow'
    if (bow && !take(s.bag, s.bag.find(i => i.id === 'arrow'))) return this.note('Keine Pfeile · Tab für Handwerk')
    this.power = Math.round(damage(i) * (heavy ? 1.9 : 1) * (1 + Math.min(0.6, (level(s.xp[0]) - 1) * 0.045)))
    this.reach = def?.reach || 2.15; this.bow = bow; this.heavy = heavy
    this.duration = heavy ? 0.85 : 0.48; this.delay = this.duration + 0.08; this.attack = 0.001
    s.stamina -= cost; this.sound('swing')
    if (i) this.wear('hand', heavy ? 2 : 1)
  }

  combat(dt) {
    this.delay -= dt
    this.shake = Math.max(0, this.shake - dt * 1.1)
    if (this.left) this.held += dt

    // Subtle melee slash arc feedback
    if (this.attack > 0.25 && this.attack < 0.65 && !this.bow) {
      this._slashMesh.visible = true
      this._slashMesh.position.set(this.p.x + this.forward.x * 0.72, this.p.y + 1.18, this.p.z + this.forward.z * 0.72)
      this._slashMesh.rotation.set(this.heavy ? 0.28 : 0.14, -this.s.yaw + (this.attack - 0.42) * 1.8, 0.2)
      this._slashMesh.material.opacity = Math.sin((this.attack - 0.25) / 0.40 * Math.PI) * (this.heavy ? 0.55 : 0.34)
    } else {
      this._slashMesh.visible = false
    }

    if (this.attack) {
      const prev = this.attack
      this.attack += dt / this.duration
      if (prev < 0.38 && this.attack >= 0.38) {
        if (this.bow) {
          const dir = this.cam.getWorldDirection(v())
          const mesh = new T.Mesh(
            new T.CylinderGeometry(0.012, 0.016, 0.84, 6).rotateX(Math.PI / 2),
            new T.MeshStandardMaterial({ color: 0xf4dca0, emissive: 0xffc668, emissiveIntensity: 0.7, roughness: 0.4 })
          )
          mesh.position.copy(this.cam.position).addScaledVector(dir, this.arm + 0.12)
          mesh.lookAt(mesh.position.clone().add(dir))
          this.scene.add(mesh); this.bolts.push({ mesh, dir, power: this.power, life: 1.15 })
        } else {
          for (const a of this.actors) {
            if (a.e.dead || !enemies[a.e.type]) continue
            const delta = v().subVectors(a.mesh.position, this.p)
            if (delta.length() < this.reach + 0.4 && this.clearPath(this.p, a.mesh.position) && (delta.normalize().dot(this.forward) > 0.25 || dist(a.e, this.p) < 1)) {
              hurt(this, a, this.power)
              this.spawnBurst(a.mesh.position, a.e.type === 'guardian' ? 0x4df5e2 : 0xffbd58, this.heavy ? 12 : 7)
              this.shake = this.heavy ? 0.12 : 0.05
            }
          }
        }
      }
      if (this.attack >= 1) this.attack = 0
    }

    this.bolts = this.bolts.filter(b => {
      const p = b.mesh.position, start = p.clone(), end = p.clone().addScaledVector(b.dir, 38 * dt)
      const line = new T.Line3(start, end)
      let stop = !this.clearPath(start, end, 0)
      if (!stop) {
        for (const a of this.actors) {
          if (a.e.dead || !enemies[a.e.type]) continue
          const center = a.mesh.position.clone(); center.y += a.e.type === 'guardian' ? 1.5 : 0.94
          if (line.closestPointToPoint(center, true, v()).distanceTo(center) < (a.e.type === 'guardian' ? 1.55 : 0.95)) {
            hurt(this, a, b.power)
            this.spawnBurst(center, a.e.type === 'guardian' ? 0x4df5e2 : 0xffca66, 9)
            stop = true; break
          }
        }
      }
      p.copy(end)
      if (stop || (b.life -= dt) <= 0 || p.y < height(p.x, p.z) || this.build.blocked(p.x, p.z, p.y)) {
        this.scene.remove(b.mesh); dispose(b.mesh); return false
      }
      return true
    })

    // Update impact & gathering feedback particles
    if (this.fx.length) {
      this.fx = this.fx.filter(p => {
        p.life -= dt
        p.vel.y -= 7.5 * dt
        p.m.position.addScaledVector(p.vel, dt)
        p.m.quaternion.copy(this.cam.quaternion)
        if (p.sharedMat) p.sharedMat.opacity = Math.max(0, p.life / p.max)
        if (p.life <= 0) {
          this.scene.remove(p.m)
          if (p.sharedMat) p.sharedMat.dispose()
          return false
        }
        return true
      })
    }
  }

  injure(dmg) {
    this.s.hp = Math.max(0, this.s.hp - dmg); this.impact = 0.38; this.shake = 0.14; this.sound('hurt')
  }

  nearStation(type) {
    if (this.build.list.some(o => o.type === type && dist(o, this.p) < 4.4)) return true
    return (type === 'forge' || type === 'bench') && dist(this.p, this.place('village')) < 10
  }

  survival(dt) {
    const s = this.s, k = profiles[s.profile]
    s.time += dt; s.hour = (s.hour + dt / 45) % 24
    if (s.time >= s.nextWeather) {
      s.weather = s.weather === 'clear' ? (Math.random() < 0.54 ? 'fog' : 'rain') : 'clear'
      s.nextWeather = s.time + 80 + Math.random() * 65
    }
    this.temp = Math.round(13 + 9 * Math.sin((s.hour - 8) * Math.PI / 12) - (s.weather === 'rain' ? 7 : 0) - Math.max(0, this.p.y) * 0.25 + (this.nearStation('fire') ? 13 : 0) + (s.hand?.id === 'torch' ? 6 : 0) + (s.body ? 4 : 0))
    s.bless = Math.max(0, s.bless - dt)
    s.food = Math.max(0, s.food - k * dt * (this.temp < 5 ? 0.16 : 0.092))
    s.water = Math.max(0, s.water - k * dt * 0.132)
    if (this.impact > 0) this.impact -= dt
    else if (s.hp > 0 && s.food > 15 && s.water > 15 && this.temp >= 4) s.hp = Math.min(100, s.hp + dt * (s.bless > 0 ? 1.6 : 0.31))
    for (const [j, end] of Object.entries(s.depleted)) if (s.time >= end) {
      const n = this.world.nodes[j]
      if (dist(n, this.p) > 1.3 && !this.build.covers(n)) { n.mesh.visible = true; delete s.depleted[j] }
    }
    for (const place of places) if (!s.found.includes(place.id) && dist(this.p, place) < 11) {
      s.found.push(place.id); this.xp(7, 25); this.note('Entdeckt · ' + place.name); this.sound('event')
    }
    if (s.pin && dist(s.pin, this.p) < 3) { s.pin = null; this.note('Wegpunkt erreicht') }
  }

  interactions() {
    const { p, build } = this
    let best = Infinity
    this.focus = null
    const choose = (obj, score) => { if (score < best) { best = score; this.focus = obj } }
    for (const a of this.actors) {
      if (people[a.e.type] && dist(p, a.e) < 3.6) choose({ npc: a.e.type, label: people[a.e.type].name + ' · Sprechen' }, dist(p, a.e) * 0.5)
    }
    const b = build.near(p, this.forward)
    if (b) {
      const interact = { chest: 'Truhe öffnen', bed: 'Rasten bis zum Morgen', fire: 'Kochen', forge: 'Schmieden', bench: 'Herstellen', door: 'Tür bewegen' }
      choose({ b, label: interact[b.type] || parts[b.type].name, onlyRemove: !interact[b.type] }, interact[b.type] ? dist(p, b) * 0.54 : 4)
    }
    this.world.nodes.forEach((n, j) => {
      if (!n.mesh.visible) return
      const d = dist(n, p)
      if (d > 3.1) return
      const dot = ((n.x - p.x) * this.forward.x + (n.z - p.z) * this.forward.z) / (d || 1)
      choose({ n, j, label: items[n.type].name + ' sammeln · Q ' + n.quality }, d - dot * 1.45)
    })
    if (lakeDistance(p.x, p.z) < 1.5) choose({ n: { type: 'water', quality: 74 }, label: 'Quellwasser schöpfen' }, 2.8)
  }

  gather(n, j) {
    const s = this.s, id = n.type, hand = s.hand?.id
    if (['iron', 'copper'].includes(id) && hand !== 'pick') return this.note('Rüste eine Spitzhacke aus · Tab')
    const skill = id === 'wood' ? 1 : ['stone', 'iron', 'copper'].includes(id) ? 2 : 4
    const bonus = skill === 1 && hand === 'axe' || skill === 2 && hand === 'pick'
    const amount = (id === 'wood' ? 5 : id === 'stone' ? 4 : id === 'herb' ? 1 : 3) * (bonus ? 2 : 1) + Math.floor((level(s.xp[skill]) - 1) / 3)
    add(s.bag, id, amount, Math.round(n.quality))
    if (bonus) this.wear()
    if (id !== 'water') {
      s.depleted[j] = s.time + 85; n.mesh.visible = false
      const burstCol = id === 'wood' ? 0xb88652 : id === 'copper' ? 0xe08d42 : id === 'iron' ? 0xb2c8dc : id === 'stone' ? 0xb5b0a2 : 0x8ec468
      this.spawnBurst(n.mesh.position, burstCol, 8)
    } else {
      this.spawnBurst(this.p, 0x7ad6e4, 8)
    }
    this.xp(skill, id === 'water' ? 2 : 12); this.sound('gather')
    this.note('+' + amount + ' ' + items[id].name + ' · Qualität ' + n.quality)
  }

  interact() {
    this.interactions()
    const f = this.focus
    if (!f) return this.note('Näher an einen Fundort oder eine Person gehen')
    if (f.n) this.gather(f.n, f.j)
    if (f.npc) { this.ui.npc = f.npc; this.ui.show('talk') }
    if (f.b) {
      const b = f.b
      if (b.type === 'door') {
        if (b.open && Math.abs((b.rot % 2 ? this.p.x - b.x : this.p.z - b.z)) < 0.39 && dist(b, this.p) < 1.2) {
          return this.note('Zum Schließen einen Schritt zurücktreten')
        }
        this.build.toggle(b)
      }
      if (b.type === 'chest') { this.ui.chest = b; this.ui.show('chest') }
      if (['bench', 'fire', 'forge'].includes(b.type)) this.ui.show('craft')
      if (b.type === 'bed') {
        this.s.bed = { x: b.x, z: b.z }; this.s.hour = 7; this.s.hp = this.s.stamina = 100; this.note('Ausgeruht · Rückkehrpunkt gesetzt')
      }
    }
    this.interactions()
  }

  cancel() { this.buildType = null; this.build.cancel() }

  preview() {
    const t = this.buildType
    if (!t) return
    this.plan = this.build.preview(t, this.p, this.forward, !enough(this.s.bag, parts[t].cost) ? 'Material fehlt' : '')
  }

  placePart() {
    this.preview()
    if (!this.plan.valid) return this.note(this.plan.reason || 'Hier ist kein Platz')
    const record = this.build.place()
    if (record) {
      record.materials = Object.fromEntries(Object.keys(parts[record.type].cost).map(id => [id, this.s.bag.find(i => i.id === id).q]))
      this.world.nodes.forEach(n => { if (n.mesh.visible && this.build.covers(n)) n.mesh.visible = false })
      pay(this.s.bag, parts[this.buildType].cost)
      this.xp(6, 15); this.sound('gather'); this.note(parts[this.buildType].name + ' errichtet')
      this.spawnBurst(v(record.x, record.y + 0.5, record.z), 0xd8b478, 10)
    }
  }

  dismantle() {
    const b = this.build.near(this.p, this.forward, this.buildType)
    if (!b) return this.note('Kein Bauteil in Reichweite')
    if (b.storage?.length) return this.note('Truhe zuerst leeren')
    if (this.build.remove(b) === false || this.build.list.includes(b)) return this.note(this.build.reason || 'Zuerst verbundene Teile entfernen')
    if (b.type === 'bed' && this.s.bed && dist(b, this.s.bed) < 0.1) this.s.bed = null
    this.world.nodes.forEach((n, j) => { if (!n.mesh.visible && !this.s.depleted[j] && !this.build.covers(n)) n.mesh.visible = true })
    const rate = Math.min(0.95, 0.6 + 0.05 * (level(this.s.xp[6]) - 1))
    for (const [id, n] of Object.entries(parts[b.type].cost)) {
      const q = b.materials?.[id]
      add(this.s.bag, id, Math.max(1, Math.floor(n * rate)), Number.isFinite(q) ? Math.max(1, Math.min(100, q)) : 50)
    }
    this.note(parts[b.type].name + ' abgebaut'); this.sound('gather')
  }

  respawn() {
    const s = this.s, b = s.bed || { x: 0, z: 0 }
    this.p.set(b.x, this.ground(b.x, b.z), b.z)
    if (this.collides(this.p.x, this.p.z, this.p.y)) {
      outer: for (let r = 1; r < 40; r++) for (let j = 0; j < 20; j++) {
        const x = b.x + r * Math.sin(j * Math.PI / 10), z = b.z + r * Math.cos(j * Math.PI / 10), y = this.ground(x, z)
        if (!this.collides(x, z, y)) { this.p.set(x, y, z); break outer }
      }
    }
    s.hp = s.stamina = 100; s.food = s.water = 65; this.jump = this.roll = this.attack = 0
    this.cancel(); this.camera()
  }

  update(dt) {
    this.aim = this.right && this.s.hand?.id === 'bow'
    this.block = this.right && !this.aim && !this.roll && !this.attack && this.s.stamina > 3
    this.survival(dt)
    this.forward.set(Math.sin(this.s.yaw), 0, -Math.cos(this.s.yaw))
    this.move(dt)
    this.camera()
    this.combat(dt)
    updateActors(this, dt)
    this.world.update(dt, this.p, this.s.hour, this.s.weather, this.s.time)
    this.build.update(dt, this.p, this.cam)
    this.preview()
    if ((this.lastPrompt -= dt) <= 0) { this.interactions(); this.lastPrompt = 0.12 }
    if ((this.lastSave += dt) > 25) { this.ui.save(false); this.lastSave = 0 }
  }

  render() {
    this.postfx.update(this.world.skyState, this.impact)
    this.postfx.render()
  }
}
