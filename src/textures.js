import * as T from 'three'

// Fast Procedural PBR Texture Synthesizer (100% original code, Node & Browser safe).
// Generates seamless Albedo, Tangent-Space Normal, and Roughness maps tuned for
// realistic dark-fantasy matte-to-satin surface response, plus Canvas2D foliage cards
// and a procedural HDR-like PMREM environment map.

const { sin, cos, floor, min, max, sqrt, abs, PI } = Math
const clamp = (v, a = 0, b = 1) => max(a, min(b, v))
const smooth = t => t * t * (3 - 2 * t)
const lerp = (a, b, t) => a + (b - a) * t

function hash2(ix, iy, seed = 0) {
  let n = Math.imul(ix, 374761393) ^ Math.imul(iy, 668265263) ^ Math.imul(seed, 1442695041)
  n = Math.imul(n ^ (n >>> 13), 1274126177)
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296
}

function tileNoise(u, v, period, seed = 0) {
  const x = u * period, y = v * period
  const ix = floor(x), iy = floor(y)
  const fx = smooth(x - ix), fy = smooth(y - iy)
  const x0 = ((ix % period) + period) % period
  const y0 = ((iy % period) + period) % period
  const x1 = (x0 + 1) % period
  const y1 = (y0 + 1) % period
  const a = hash2(x0, y0, seed)
  const b = hash2(x1, y0, seed)
  const c = hash2(x0, y1, seed)
  const d = hash2(x1, y1, seed)
  return lerp(lerp(a, b, fx), lerp(c, d, fx), fy)
}

function fbm(u, v, basePeriod, octaves, seed = 0) {
  let val = 0, amp = 0.5, norm = 0, p = basePeriod
  for (let o = 0; o < octaves; o++) {
    val += amp * tileNoise(u, v, p, seed + o * 31)
    norm += amp
    amp *= 0.5
    p *= 2
  }
  return val / norm
}

function ridgeFbm(u, v, basePeriod, octaves, seed = 0) {
  let val = 0, amp = 0.5, norm = 0, p = basePeriod
  for (let o = 0; o < octaves; o++) {
    const n = 1 - abs(tileNoise(u, v, p, seed + o * 47) * 2 - 1)
    val += amp * n * n
    norm += amp
    amp *= 0.5
    p *= 2
  }
  return val / norm
}

function makeDataTex(data, size, srgb = false, repeat = true) {
  const tex = new T.DataTexture(data, size, size)
  if (repeat) tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.generateMipmaps = true
  tex.minFilter = T.LinearMipmapLinearFilter
  tex.magFilter = T.LinearFilter
  tex.anisotropy = 4
  if (srgb) tex.colorSpace = T.SRGBColorSpace
  tex.needsUpdate = true
  return tex
}

function heightToNormal(height, size, strength = 1.6) {
  const data = new Uint8Array(size * size * 4)
  const at = (x, y) => height[((y + size) % size) * size + ((x + size) % size)]
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const tl = at(x - 1, y - 1), t = at(x, y - 1), tr = at(x + 1, y - 1)
      const l = at(x - 1, y), r = at(x + 1, y)
      const bl = at(x - 1, y + 1), b = at(x, y + 1), br = at(x + 1, y + 1)
      const dx = (tr + 2 * r + br - (tl + 2 * l + bl)) * strength
      const dy = (bl + 2 * b + br - (tl + 2 * t + tr)) * strength
      const inv = 1 / sqrt(dx * dx + dy * dy + 1.0)
      const k = (y * size + x) * 4
      data[k] = clamp((-dx * inv * 0.5 + 0.5) * 255, 0, 255) | 0
      data[k + 1] = clamp((-dy * inv * 0.5 + 0.5) * 255, 0, 255) | 0
      data[k + 2] = clamp((inv * 0.5 + 0.5) * 255, 0, 255) | 0
      data[k + 3] = 255
    }
  }
  return makeDataTex(data, size, false, true)
}

function buildPBRSet(size, fn, normalStrength = 1.6) {
  const col = new Uint8Array(size * size * 4)
  const rgh = new Uint8Array(size * size * 4)
  const hgt = new Float32Array(size * size)
  const out = { r: 0, g: 0, b: 0, h: 0.5, rough: 0.85 }
  for (let y = 0; y < size; y++) {
    const v = y / size
    for (let x = 0; x < size; x++) {
      const u = x / size
      fn(u, v, x, y, out)
      const idx = y * size + x
      const k = idx * 4
      col[k] = clamp(out.r * 255, 0, 255) | 0
      col[k + 1] = clamp(out.g * 255, 0, 255) | 0
      col[k + 2] = clamp(out.b * 255, 0, 255) | 0
      col[k + 3] = 255
      const rv = clamp(out.rough * 255, 0, 255) | 0
      rgh[k] = rgh[k + 1] = rgh[k + 2] = rv
      rgh[k + 3] = 255
      hgt[idx] = out.h
    }
  }
  return {
    map: makeDataTex(col, size, true, true),
    normalMap: heightToNormal(hgt, size, normalStrength),
    roughnessMap: makeDataTex(rgh, size, false, true)
  }
}

const cache = new Map()
function cached(name, builder) {
  if (!cache.has(name)) cache.set(name, builder())
  return cache.get(name)
}

export function pbrTextures() {
  return cached('pbr', () => {
    // 1. Highland Grass / Deep Mossy Meadow Soil (Terrain)
    const grass = buildPBRSet(128, (u, v, x, y, o) => {
      const macro = fbm(u, v, 4, 3, 11)
      const blades = fbm(u * 2, v * 2, 12, 3, 29)
      const fine = hash2(x, y, 71)
      const moss = smooth(clamp((macro - 0.35) * 2.0))
      const dry = smooth(clamp((blades - 0.58) * 2.4))
      const h = macro * 0.45 + blades * 0.42 + fine * 0.13
      o.r = lerp(lerp(0.20, 0.27, moss), 0.42, dry * 0.5) * (0.85 + h * 0.30)
      o.g = lerp(lerp(0.25, 0.33, moss), 0.38, dry * 0.5) * (0.85 + h * 0.30)
      o.b = lerp(lerp(0.12, 0.15, moss), 0.20, dry * 0.5) * (0.85 + h * 0.30)
      o.h = h
      o.rough = clamp(0.88 + (1 - blades) * 0.10, 0.72, 0.98)
    }, 1.35)

    // 2. Compacted Dirt Trail / Village Earth with Fine Gravel (Terrain)
    const dirt = buildPBRSet(128, (u, v, x, y, o) => {
      const soil = fbm(u, v, 5, 3, 103)
      const pebble = ridgeFbm(u, v, 12, 2, 137)
      const grit = hash2(x, y, 173)
      const pebMask = smooth(clamp((pebble - 0.68) * 4.5))
      const h = soil * 0.55 + pebMask * 0.30 + grit * 0.15
      o.r = lerp(0.36, 0.45, pebMask) * (0.80 + soil * 0.36)
      o.g = lerp(0.29, 0.40, pebMask) * (0.80 + soil * 0.36)
      o.b = lerp(0.21, 0.33, pebMask) * (0.80 + soil * 0.36)
      o.h = h
      o.rough = clamp(0.90 - pebMask * 0.14, 0.66, 0.98)
    }, 1.45)

    // 3. Craggy Dark Granite Rock & Cliff Strata (Terrain, Boulders, Cavern)
    const rock = buildPBRSet(128, (u, v, x, y, o) => {
      const warp = fbm(u, v, 4, 2, 211) * 0.10
      const strata = ridgeFbm(u + warp, v * 1.4 + warp, 6, 3, 241)
      const cracks = ridgeFbm(u, v, 10, 3, 277)
      const lichen = smooth(clamp((fbm(u, v, 4, 2, 331) - 0.64) * 4.0))
      const h = strata * 0.55 + cracks * 0.35 + hash2(x, y, 307) * 0.10
      const shade = 0.65 + h * 0.52
      o.r = lerp(0.33, 0.25, lichen) * shade
      o.g = lerp(0.33, 0.31, lichen) * shade
      o.b = lerp(0.31, 0.20, lichen) * shade
      o.h = h
      o.rough = clamp(0.78 + (1 - cracks) * 0.18 + lichen * 0.06, 0.58, 0.96)
    }, 2.9)

    // 4. Tree Bark (Deep vertical dark-conifer bark fissures + lichen)
    const bark = buildPBRSet(128, (u, v, x, y, o) => {
      const warp = fbm(u, v, 4, 2, 401) * 0.05
      const ridges = ridgeFbm(u * 2.2 + warp, v * 0.5, 8, 3, 433)
      const moss = smooth(clamp((fbm(u, v, 4, 2, 487) - 0.66) * 4.5))
      const h = ridges * 0.82 + hash2(x, y, 461) * 0.18
      const shade = 0.58 + h * 0.62
      o.r = lerp(0.30, 0.21, moss) * shade
      o.g = lerp(0.22, 0.28, moss) * shade
      o.b = lerp(0.15, 0.14, moss) * shade
      o.h = h
      o.rough = clamp(0.88 + (1 - h) * 0.10, 0.74, 0.98)
    }, 2.8)

    // 5. Cut Medieval Timber Planks (Horizontal plank boards + wood grain)
    const plank = buildPBRSet(128, (u, v, x, y, o) => {
      const rows = 6
      const py = v * rows, row = floor(py), fy = py - row
      const seamY = smooth(clamp(min(fy, 1 - fy) * 16))
      const stagger = (row * 0.37) % 1
      const px = (u + stagger) * 2, fx = px - floor(px)
      const seamX = smooth(clamp(min(fx, 1 - fx) * 24))
      const seam = min(seamY, seamX)
      const grainWarp = fbm(u + stagger, v * 0.4 + row * 0.19, 5, 2, 521)
      const grain = 0.5 + 0.5 * sin((v * 42 + grainWarp * 12) * PI)
      const boardTone = 0.84 + hash2(row, floor(px), 557) * 0.28
      const h = (0.38 + grain * 0.44 + grainWarp * 0.18) * (0.25 + 0.75 * seam)
      const l = boardTone * (0.76 + grain * 0.24) * (0.42 + 0.58 * seam)
      o.r = l; o.g = l * 0.95; o.b = l * 0.88
      o.h = h
      o.rough = clamp(0.78 + (1 - grain) * 0.12 + (1 - seam) * 0.14, 0.64, 0.97)
    }, 2.1)

    // 6. Rough-Hewn Medieval Stone Masonry (Coursed fieldstone + dark mortar)
    const masonry = buildPBRSet(128, (u, v, x, y, o) => {
      const rows = 6, py = v * rows, row = floor(py), fy = py - row
      const offset = (row % 2) * 0.5 + hash2(row, 1, 613) * 0.14
      const cols = 4, px = (u + offset) * cols, col = floor(px), fx = px - col
      const wobble = (fbm(u, v, 10, 2, 641) - 0.5) * 0.08
      const mortar = smooth(clamp(min((min(fx, 1 - fx) + wobble) * 1.15, (min(fy, 1 - fy) + wobble) * 1.45) * 13))
      const stoneVar = 0.78 + hash2(col, row, 673) * 0.34
      const pit = fbm(u, v, 10, 3, 701)
      const moss = smooth(clamp((1 - mortar) * 0.65 + (fbm(u, v, 5, 2, 733) - 0.66) * 3.5))
      const h = mortar * (0.64 + pit * 0.36) + (1 - mortar) * 0.14
      const base = lerp(0.34, stoneVar * (0.80 + pit * 0.28), mortar)
      o.r = lerp(base, base * 0.72, moss * 0.45)
      o.g = lerp(base * 0.98, base * 0.94, moss * 0.45)
      o.b = lerp(base * 0.93, base * 0.62, moss * 0.45)
      o.h = h
      o.rough = clamp(0.82 + (1 - mortar) * 0.14, 0.66, 0.98)
    }, 2.7)

    // 7. Layered Medieval Shingle / Mossy Roof
    const roof = buildPBRSet(128, (u, v, x, y, o) => {
      const rows = 10, cols = 8
      const py = v * rows, row = floor(py), fy = py - row
      const px = (u + (row % 2) * 0.5) * cols, col = floor(px), fx = px - col
      const edgeX = smooth(clamp(min(fx, 1 - fx) * 16))
      const lap = smooth(clamp(fy * 6))
      const tileTone = 0.74 + hash2(col, row, 769) * 0.38
      const fiber = fbm(u * 2, v * 0.8, 12, 2, 797)
      const moss = smooth(clamp((fbm(u, v, 4, 2, 823) - 0.58) * 3.2))
      const h = (0.26 + lap * 0.64 + fiber * 0.10) * (0.38 + 0.62 * edgeX)
      const l = tileTone * (0.62 + lap * 0.38) * (0.78 + fiber * 0.30) * (0.65 + 0.35 * edgeX)
      o.r = lerp(l, l * 0.62, moss * 0.55)
      o.g = lerp(l * 0.92, l * 0.88, moss * 0.55)
      o.b = lerp(l * 0.84, l * 0.52, moss * 0.55)
      o.h = h
      o.rough = clamp(0.86 + moss * 0.10, 0.70, 0.98)
    }, 2.4)

    // 8. Ancient Carved Tech-Ruin Basalt
    const ruinStone = buildPBRSet(128, (u, v, x, y, o) => {
      const blockU = abs((u * 2 % 1) - 0.5)
      const blockV = abs((v * 4 % 1) - 0.5)
      const bevel = smooth(clamp(min(0.5 - blockU, 0.5 - blockV) * 16))
      const groove = abs(u - 0.5) < 0.032 || abs((v * 2 % 1) - 0.5) < 0.025 ? 0.30 : 1.0
      const wear = ridgeFbm(u, v, 8, 3, 863)
      const moss = smooth(clamp((fbm(u, v, 4, 2, 911) - 0.62) * 3.8))
      const h = (0.40 + wear * 0.48 + hash2(x, y, 887) * 0.12) * (0.40 + 0.60 * bevel) * groove
      const l = (0.66 + wear * 0.34) * (0.60 + 0.40 * bevel) * (0.70 + 0.30 * groove)
      o.r = lerp(l * 0.86, l * 0.56, moss * 0.6)
      o.g = lerp(l * 0.90, l * 0.84, moss * 0.6)
      o.b = lerp(l * 0.92, l * 0.54, moss * 0.6)
      o.h = h
      o.rough = clamp(0.74 + (1 - wear) * 0.18 + moss * 0.10, 0.52, 0.96)
    }, 2.5)

    // 9. Fine Woven Linen / Wool Cloth (Subtle natural fabric micro-texture, NO chunky stripes!)
    const cloth = buildPBRSet(128, (u, v, x, y, o) => {
      const wx = sin(u * 96 * PI)
      const wy = sin(v * 96 * PI)
      const weave = 0.5 + 0.22 * (wx * wy)
      const slub = fbm(u, v, 8, 2, 941)
      const h = weave * 0.5 + slub * 0.5
      const l = 0.90 + h * 0.16
      o.r = l; o.g = l; o.b = l
      o.h = h
      o.rough = clamp(0.88 + (1 - weave) * 0.08, 0.80, 0.98)
    }, 0.65)

    // 10. Supple Tanned Matte-Satin Leather (Refined fine pebble grain, NO melted shiny look!)
    const leather = buildPBRSet(128, (u, v, x, y, o) => {
      const pebble = fbm(u, v, 18, 2, 977)
      const crease = fbm(u, v, 5, 2, 1009)
      const h = pebble * 0.55 + crease * 0.45
      const l = 0.86 + h * 0.22
      o.r = l; o.g = l * 0.99; o.b = l * 0.97
      o.h = h
      o.rough = clamp(0.68 + (1 - pebble) * 0.18, 0.56, 0.90)
    }, 0.72)

    // 11. Hammered Forged Metal (Steel blades, iron plates, brass clasps)
    const metal = buildPBRSet(128, (u, v, x, y, o) => {
      const hammer = fbm(u, v, 10, 2, 1039)
      const brush = fbm(u * 3, v * 0.6, 12, 2, 1063)
      const h = hammer * 0.55 + brush * 0.45
      const l = 0.88 + h * 0.20
      o.r = l; o.g = l; o.b = l
      o.h = h
      o.rough = clamp(0.30 + (1 - brush) * 0.22, 0.20, 0.62)
    }, 0.95)

    // 12. Soft Layered Animal Fur (Nordic wolf-fur mantles, wildlife pelts)
    const fur = buildPBRSet(128, (u, v, x, y, o) => {
      const warp = fbm(u, v, 5, 2, 1093) * 0.06
      const strands = fbm(u * 4 + warp, v * 0.9, 14, 2, 1117)
      const tuft = fbm(u, v, 7, 2, 1151)
      const h = strands * 0.68 + tuft * 0.32
      const l = 0.76 + h * 0.42
      o.r = l; o.g = l; o.b = l
      o.h = h
      o.rough = clamp(0.90 + (1 - strands) * 0.08, 0.82, 0.99)
    }, 1.15)

    // 13. Silky Natural Hair Strands (Smooth fine streaks, zero blocky grooves!)
    const hair = buildPBRSet(128, (u, v, x, y, o) => {
      const strand = fbm(u * 5, v * 0.5, 14, 2, 1187)
      const fine = sin(u * 80 * PI + strand * 5) * 0.5 + 0.5
      const h = strand * 0.60 + fine * 0.40
      const l = 0.84 + h * 0.28
      o.r = l; o.g = l; o.b = l
      o.h = h
      o.rough = clamp(0.54 + (1 - fine) * 0.18, 0.44, 0.78)
    }, 0.65)

    // 14. Smooth Natural Skin Micro-Detail
    const skin = buildPBRSet(64, (u, v, x, y, o) => {
      const soft = fbm(u, v, 8, 2, 1223)
      o.r = 0.97 + soft * 0.05; o.g = 0.96 + soft * 0.05; o.b = 0.95 + soft * 0.05
      o.h = soft
      o.rough = clamp(0.62 + (1 - soft) * 0.10, 0.56, 0.76)
    }, 0.25)

    return { grass, dirt, rock, bark, plank, masonry, roof, ruinStone, cloth, leather, metal, fur, hair, skin }
  })
}

function makeFallbackTex() {
  const data = new Uint8Array([140, 150, 120, 255])
  return makeDataTex(data, 1, true, false)
}

function seedRng(seed) {
  let s = seed >>> 0
  return () => { s = (Math.imul(1664525, s) + 1013904223) >>> 0; return s / 4294967296 }
}

export function foliageTextures() {
  return cached('foliage', () => {
    if (typeof document === 'undefined') {
      const fb = makeFallbackTex()
      return { pineBough: fb, oakCanopy: fb, fern: fb, grass: fb, reed: fb, particle: fb }
    }

    // 1. Crisp Feathery Pine Bough Card (Airy needles so forest light filters through!)
    const pineBough = (() => {
      const c = document.createElement('canvas')
      c.width = 512; c.height = 512
      const ctx = c.getContext('2d'), rand = seedRng(4111)
      ctx.clearRect(0, 0, 512, 512)
      const drawSpray = (x0, y0, angle, len, depth) => {
        const x1 = x0 + cos(angle) * len
        const y1 = y0 + sin(angle) * len
        ctx.strokeStyle = depth === 0 ? '#3a291c' : '#4a3625'
        ctx.lineWidth = depth === 0 ? 6 : 3
        ctx.lineCap = 'round'
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke()
        const steps = floor(len * 0.52)
        for (let i = 3; i < steps; i++) {
          const t = i / steps
          const bx = lerp(x0, x1, t), by = lerp(y0, y1, t)
          for (const side of [-1, 1]) {
            const na = angle + side * (0.45 + rand() * 0.42)
            const nl = (14 + rand() * 20) * (1.05 - t * 0.45) * (depth === 0 ? 1.1 : 0.8)
            const shade = 54 + floor(t * 48 + rand() * 34)
            const r = floor(shade * 0.56), g = floor(shade * 0.94 + 14), b = floor(shade * 0.48)
            ctx.strokeStyle = `rgb(${r},${g},${b})`
            ctx.lineWidth = 1.9 + rand() * 1.2
            ctx.beginPath()
            ctx.moveTo(bx, by)
            ctx.lineTo(bx + cos(na) * nl, by + sin(na) * nl)
            ctx.stroke()
          }
        }
        if (depth < 1) {
          for (let i = 1; i <= 6; i++) {
            const t = i / 7.2
            const bx = lerp(x0, x1, t), by = lerp(y0, y1, t)
            for (const side of [-1, 1]) {
              drawSpray(bx, by, angle + side * (0.50 + rand() * 0.24), len * (0.44 - t * 0.26), depth + 1)
            }
          }
        }
      }
      drawSpray(256, 36, PI * 0.5, 420, 0)
      drawSpray(256, 56, PI * 0.5 - 0.40, 340, 0)
      drawSpray(256, 56, PI * 0.5 + 0.40, 340, 0)
      drawSpray(256, 78, PI * 0.5 - 0.74, 235, 1)
      drawSpray(256, 78, PI * 0.5 + 0.74, 235, 1)
      const tex = new T.CanvasTexture(c)
      tex.colorSpace = T.SRGBColorSpace
      tex.anisotropy = 4
      return tex
    })()

    // 2. Deciduous Oak/Birch Leaf Cluster Card
    const oakCanopy = (() => {
      const c = document.createElement('canvas')
      c.width = 512; c.height = 512
      const ctx = c.getContext('2d'), rand = seedRng(5197)
      ctx.clearRect(0, 0, 512, 512)
      ctx.strokeStyle = '#382a1e'; ctx.lineWidth = 5
      for (let i = 0; i < 6; i++) {
        const a = -PI * 0.5 + (rand() - 0.5) * 1.5
        ctx.beginPath(); ctx.moveTo(256, 420); ctx.lineTo(256 + cos(a) * 240, 260 + sin(a) * 180); ctx.stroke()
      }
      for (let i = 0; i < 290; i++) {
        const rad = sqrt(rand()) * 195
        const ang = rand() * PI * 2
        const x = 256 + cos(ang) * rad * 1.05
        const y = 256 + sin(ang) * rad * 0.92
        const leafAng = rand() * PI * 2
        const lw = 14 + rand() * 16, lh = 26 + rand() * 24
        const light = 0.46 + (1 - rad / 210) * 0.30 + (256 - y) / 600 + rand() * 0.22
        const warm = rand() < 0.18 ? 1 : 0
        const r = clamp((warm ? 136 : 80) * light, 20, 215) | 0
        const g = clamp((warm ? 116 : 116) * light, 28, 215) | 0
        const b = clamp((warm ? 48 : 56) * light, 14, 150) | 0
        ctx.save()
        ctx.translate(x, y); ctx.rotate(leafAng)
        ctx.fillStyle = `rgb(${r},${g},${b})`
        ctx.beginPath(); ctx.ellipse(0, 0, lw * 0.5, lh * 0.5, 0, 0, PI * 2); ctx.fill()
        ctx.strokeStyle = 'rgba(22,34,18,0.42)'; ctx.lineWidth = 1.2
        ctx.beginPath(); ctx.moveTo(0, -lh * 0.42); ctx.lineTo(0, lh * 0.42); ctx.stroke()
        ctx.restore()
      }
      const tex = new T.CanvasTexture(c)
      tex.colorSpace = T.SRGBColorSpace
      tex.anisotropy = 4
      return tex
    })()

    // 3. Woodland Bracken Fern Frond Card
    const fern = (() => {
      const c = document.createElement('canvas')
      c.width = 256; c.height = 512
      const ctx = c.getContext('2d'), rand = seedRng(6217)
      ctx.clearRect(0, 0, 256, 512)
      ctx.strokeStyle = '#334d22'; ctx.lineWidth = 5
      ctx.beginPath(); ctx.moveTo(128, 504); ctx.quadraticCurveTo(132, 260, 128, 18); ctx.stroke()
      for (let i = 0; i < 24; i++) {
        const t = i / 23, y = lerp(475, 28, t)
        const span = sin(t * PI * 0.92 + 0.14) * 108 * (1 - t * 0.25)
        for (const side of [-1, 1]) {
          const x1 = 128 + side * span, y1 = y - 16 - rand() * 8
          const g = floor(96 + t * 54 + rand() * 24)
          ctx.fillStyle = `rgb(${floor(g * 0.62)},${g},${floor(g * 0.34)})`
          ctx.beginPath()
          ctx.moveTo(128, y + 6)
          ctx.quadraticCurveTo(128 + side * span * 0.55, y - 14, x1, y1)
          ctx.quadraticCurveTo(128 + side * span * 0.55, y + 4, 128, y - 3)
          ctx.closePath(); ctx.fill()
        }
      }
      const tex = new T.CanvasTexture(c)
      tex.colorSpace = T.SRGBColorSpace
      tex.anisotropy = 4
      return tex
    })()

    // 4. Lush Tapered Wild Highland Grass Clump (Warm golden-olive tips blending seamlessly with ground!)
    const grass = (() => {
      const c = document.createElement('canvas')
      c.width = 512; c.height = 256
      const ctx = c.getContext('2d'), rand = seedRng(7331)
      ctx.clearRect(0, 0, 512, 256)
      for (let i = 0; i < 185; i++) {
        const x0 = 18 + rand() * 476
        const edgeFade = 1 - abs(x0 / 512 - 0.5) * 1.25
        const len = (76 + rand() * 165) * max(0.38, edgeFade)
        const bend = (rand() - 0.5) * 118
        const w = 2.8 + rand() * 2.8
        const dry = rand() < 0.34
        const grad = ctx.createLinearGradient(x0, 256, x0 + bend, 256 - len)
        if (dry) {
          grad.addColorStop(0, 'rgb(74,70,38)')
          grad.addColorStop(0.55, 'rgb(156,140,74)')
          grad.addColorStop(1, 'rgb(212,188,112)')
        } else {
          grad.addColorStop(0, 'rgb(52,66,34)')
          grad.addColorStop(0.55, 'rgb(112,130,64)')
          grad.addColorStop(1, 'rgb(172,180,96)')
        }
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.moveTo(x0 - w * 0.5, 256)
        ctx.quadraticCurveTo(x0 + bend * 0.35 - w * 0.25, 256 - len * 0.55, x0 + bend, 256 - len)
        ctx.quadraticCurveTo(x0 + bend * 0.35 + w * 0.25, 256 - len * 0.55, x0 + w * 0.5, 256)
        ctx.closePath(); ctx.fill()
      }
      const tex = new T.CanvasTexture(c)
      tex.colorSpace = T.SRGBColorSpace
      tex.anisotropy = 4
      return tex
    })()

    // 5. Delicate Lakeside Sedge & Cattails
    const reed = (() => {
      const c = document.createElement('canvas')
      c.width = 256; c.height = 512
      const ctx = c.getContext('2d'), rand = seedRng(8423)
      ctx.clearRect(0, 0, 256, 512)
      for (let i = 0; i < 28; i++) {
        const x0 = 36 + rand() * 184, len = 220 + rand() * 250, bend = (rand() - 0.5) * 65
        const grad = ctx.createLinearGradient(x0, 512, x0 + bend, 512 - len)
        grad.addColorStop(0, '#3a4626'); grad.addColorStop(0.6, '#6d7b42'); grad.addColorStop(1, '#a99e62')
        ctx.strokeStyle = grad; ctx.lineWidth = 3.2 + rand() * 2.2
        ctx.beginPath(); ctx.moveTo(x0, 512); ctx.quadraticCurveTo(x0 + bend * 0.35, 512 - len * 0.55, x0 + bend, 512 - len); ctx.stroke()
        if (i % 5 === 0) {
          ctx.strokeStyle = '#4c3221'; ctx.lineWidth = 10; ctx.lineCap = 'round'
          const tx = x0 + bend * 0.85, ty = 512 - len * 0.85
          ctx.beginPath(); ctx.moveTo(tx, ty + 28); ctx.lineTo(tx + bend * 0.08, ty - 14); ctx.stroke()
        }
      }
      const tex = new T.CanvasTexture(c)
      tex.colorSpace = T.SRGBColorSpace
      tex.anisotropy = 4
      return tex
    })()

    // 6. Soft Radial Atmospheric Particle Sprite
    const particle = (() => {
      const c = document.createElement('canvas')
      c.width = 64; c.height = 64
      const ctx = c.getContext('2d')
      const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 31)
      g.addColorStop(0, 'rgba(255,255,255,1)')
      g.addColorStop(0.28, 'rgba(255,255,255,0.65)')
      g.addColorStop(0.65, 'rgba(255,255,255,0.14)')
      g.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64)
      return new T.CanvasTexture(c)
    })()

    return { pineBough, oakCanopy, fern, grass, reed, particle }
  })
}

export function createEnvironment(renderer) {
  const pmrem = new T.PMREMGenerator(renderer)
  pmrem.compileEquirectangularShader()
  const envScene = new T.Scene()
  const domeGeo = new T.SphereGeometry(20, 24, 16)
  const domeMat = new T.ShaderMaterial({
    side: T.BackSide,
    vertexShader: `
      varying vec3 vDir;
      void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: `
      varying vec3 vDir;
      void main() {
        float y = vDir.y;
        vec3 zenith = vec3(0.11, 0.17, 0.27);
        vec3 horizon = vec3(0.62, 0.52, 0.40);
        vec3 ground = vec3(0.09, 0.08, 0.07);
        vec3 col = y >= 0.0 ? mix(horizon, zenith, pow(y, 0.52)) : mix(horizon * 0.45, ground, pow(-y, 0.45));
        vec3 sunDir = normalize(vec3(0.55, 0.38, -0.74));
        float sun = max(dot(vDir, sunDir), 0.0);
        col += vec3(2.8, 2.0, 1.1) * pow(sun, 32.0) + vec3(0.42, 0.32, 0.20) * pow(sun, 4.0);
        vec3 rimDir = normalize(vec3(-0.65, 0.35, 0.65));
        col += vec3(0.22, 0.34, 0.48) * pow(max(dot(vDir, rimDir), 0.0), 3.0);
        gl_FragColor = vec4(col, 1.0);
      }
    `
  })
  const dome = new T.Mesh(domeGeo, domeMat)
  envScene.add(dome)
  const target = pmrem.fromScene(envScene, 0.04)
  domeGeo.dispose(); domeMat.dispose(); pmrem.dispose()
  return target.texture
}
