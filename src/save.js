import { items, profiles } from './inventory.js'
import { parts } from './build.js'
import { people, enemies } from './inhabitants.js'

export const key = 'frontier-saga-0.2'
const legacyKey = 'frontier-saga-0.1'

export function read(k = key) {
  try {
    const raw = localStorage.getItem(k) ?? (k === key ? localStorage.getItem(legacyKey) : null)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function store(data, k = key) {
  try {
    localStorage.setItem(k, JSON.stringify(data))
    return true
  } catch {
    return false
  }
}

export function download(data) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' }))
  a.download = 'Frontier-' + data.name.replace(/[^a-zA-Z0-9äöüÄÖÜß-]/g, '_') + '.json'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 2000)
}

export function validate(s) {
  const check = b => { if (!b) throw Error('Ungültiger Spielstand oder falsche Version.') }
  const num = (n, min = 0, max = 1e9) => Number.isFinite(n) && n >= min && n <= max
  const pos = p => num(p?.x, -135, 135) && num(p.z, -135, 135)
  const id = (dict, k) => typeof k === 'string' && Object.hasOwn(dict, k)
  const bool = k => k === undefined || typeof k === 'boolean'
  const array = (a, n) => Array.isArray(a) && a.length <= n

  check(s?.version === 1 && typeof s.name === 'string' && s.name.length <= 24 && id(profiles, s.profile))
  check(pos(s) && num(s.time) && num(s.hour, 0, 24) && num(s.nextWeather) && num(s.bless) && num(s.coins) && num(s.yaw, -1e9) && num(s.pitch, -1, 1.5))
  check(['hp', 'food', 'water', 'stamina'].every(k => num(s[k], 0, 100)) && ['clear', 'rain', 'fog'].includes(s.weather))
  check(
    s.look &&
    ['m', 'f'].includes(s.look.body) &&
    ['short', 'long', 'knot', 'bald', 'braids', 'wrap'].includes(s.look.style) &&
    (s.look.culture === undefined || ['nordic', 'desert', 'frontier'].includes(s.look.culture)) &&
    ['skin', 'hair', 'cloth'].every(k => /^#[0-9a-f]{6}$/i.test(s.look[k]))
  )
  check(array(s.slots, 8) && s.slots.length === 8 && s.slots.every(k => id(items, k)))
  check(array(s.xp, 8) && s.xp.length === 8 && s.xp.every(n => num(n)) && array(s.found, 16) && s.found.every(k => typeof k === 'string'))
  check((!s.pin || pos(s.pin)) && (!s.bed || pos(s.bed)))
  check(s.quests && typeof s.quests === 'object' && Object.entries(s.quests).every(([k, n]) => Object.hasOwn(people, k) && [1, 2].includes(n)))
  check(s.depleted && typeof s.depleted === 'object' && Object.entries(s.depleted).every(([k, n]) => /^\d+$/.test(k) && num(n)))

  const bag = b => {
    const used = new Set()
    return array(b, 5000) && b.every(i => {
      if (!id(items, i.id) || !Number.isInteger(i.n) || !num(i.n, 1) || !num(i.q, 0, 100) || !bool(i.equipped)) return false
      const d = items[i.id]
      if (!d.dur) return !i.equipped && i.max === undefined && i.dur === undefined
      if (i.equipped) {
        if (used.has(d.slot) || !i.dur || b !== s.bag) return false
        used.add(d.slot)
      }
      return i.n === 1 && num(i.max, 1, 1000) && num(i.dur, 0, i.max)
    })
  }
  check(bag(s.bag) && array(s.buildings, 4000) && s.buildings.every(o =>
    pos(o) && num(o.y, -10, 150) && Number.isInteger(o.rot) && num(o.rot, 0, 3) &&
    id(parts, o.type) && bool(o.open) && (o.scale === undefined || num(o.scale, 0.1, 2)) &&
    (o.type !== 'chest' || bag(o.storage))
  ))
  check(array(s.events, 3) && s.events.length === 3 && s.events.every(e => bool(e.active) && num(e.next) && num(e.wins) && (!e.active || num(e.end))))
  check(array(s.entities, 64) && s.entities.length > 0 && s.entities.every(e =>
    pos(e) && num(e.hx, -150, 150) && num(e.hz, -150, 150) && num(e.hp) && num(e.dead) &&
    Number.isInteger(e.event) && num(e.event, -1, 2) &&
    ((id(people, e.type) && !e.dead && e.event === -1) || id(enemies, e.type))
  ))
  return s
}
