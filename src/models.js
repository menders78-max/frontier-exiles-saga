import * as T from 'three'
import { pbrTextures } from './textures.js'

// High-detail procedural PBR characters, cultural dark-fantasy outfits (Nordic,
// Oriental/Desert, Frontier), realistic male/female anatomy, wildlife, and ancient guardian.
// Units are metres, soles rest at y = 0, forward faces -Z.

const { sin, cos, PI, pow, max, min, abs } = Math
const templates = new Map(), props = new Map()
let matsCache = null

function getMats() {
  if (matsCache) return matsCache
  const tex = pbrTextures()
  matsCache = {
    skin: new T.MeshStandardMaterial({
      map: tex.skin.map, normalMap: tex.skin.normalMap, normalScale: new T.Vector2(0.18, 0.18),
      roughnessMap: tex.skin.roughnessMap, roughness: 0.64, metalness: 0.0, vertexColors: true
    }),
    hair: new T.MeshStandardMaterial({
      map: tex.hair.map, normalMap: tex.hair.normalMap, normalScale: new T.Vector2(0.32, 0.32),
      roughnessMap: tex.hair.roughnessMap, roughness: 0.58, metalness: 0.04, vertexColors: true
    }),
    cloth: new T.MeshPhysicalMaterial({
      map: tex.cloth.map, normalMap: tex.cloth.normalMap, normalScale: new T.Vector2(0.28, 0.28),
      roughnessMap: tex.cloth.roughnessMap, roughness: 0.90, metalness: 0.0,
      sheen: 0.48, sheenRoughness: 0.78, sheenColor: new T.Color(0xd2c6b2), vertexColors: true
    }),
    leather: new T.MeshStandardMaterial({
      map: tex.leather.map, normalMap: tex.leather.normalMap, normalScale: new T.Vector2(0.30, 0.30),
      roughnessMap: tex.leather.roughnessMap, roughness: 0.68, metalness: 0.03, vertexColors: true
    }),
    fur: new T.MeshStandardMaterial({
      map: tex.fur.map, normalMap: tex.fur.normalMap, normalScale: new T.Vector2(0.55, 0.55),
      roughnessMap: tex.fur.roughnessMap, roughness: 0.94, metalness: 0.0, vertexColors: true
    }),
    metal: new T.MeshStandardMaterial({
      map: tex.metal.map, normalMap: tex.metal.normalMap, normalScale: new T.Vector2(0.45, 0.45),
      roughnessMap: tex.metal.roughnessMap, roughness: 0.30, metalness: 0.85, vertexColors: true
    }),
    eye: new T.MeshPhysicalMaterial({
      roughness: 0.05, metalness: 0.04, clearcoat: 1.0, clearcoatRoughness: 0.05, vertexColors: true
    }),
    stone: new T.MeshStandardMaterial({
      map: tex.ruinStone.map, normalMap: tex.ruinStone.normalMap, normalScale: new T.Vector2(1.25, 1.25),
      roughnessMap: tex.ruinStone.roughnessMap, roughness: 0.82, metalness: 0.08, vertexColors: true
    }),
    glow: new T.MeshStandardMaterial({
      color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 2.3, roughness: 0.2, vertexColors: true
    })
  }
  return matsCache
}

const black = 0x1b1715, leatherDark = 0x3f291e, leatherWarm = 0x623d28, trimGold = 0x9c7648
const brass = 0xc29a58, gold = 0xd6b064, steel = 0xa4aab0, iron = 0x454a4d

const group = (parent, name, x = 0, y = 0, z = 0) => {
  const g = new T.Group()
  g.name = name
  g.position.set(x, y, z)
  parent?.add(g)
  return g
}

function shade(c, v) { return new T.Color(c).multiplyScalar(v) }

// Multi-material organic loft/tube/sphere builder per bone.
// Smooth normal interpolation & zero harsh vertex jitter on skin/faces!
function builder(parent) {
  const mats = getMats()
  const buckets = new Map()

  function bucket(matKey) {
    if (!buckets.has(matKey)) buckets.set(matKey, { pos: [], rgb: [], idx: [], uv: [], seed: 123 })
    return buckets.get(matKey)
  }

  function vertex(b, x, y, z, c, v, jitter = 0.04) {
    let l = v
    if (jitter > 0) {
      b.seed = Math.imul(b.seed, 16807) >>> 0
      l *= (1 - jitter * 0.5 + jitter * b.seed / 4294967296)
    }
    b.uv.push(x * 3.8 + 0.35 * z, y * 3.8 - 0.35 * z)
    b.pos.push(x, y, z)
    b.rgb.push(c.r * l, c.g * l, c.b * l)
  }

  function loft(matKey, color, rings, n = 16, square = 1, jitter = 0.035) {
    const b = bucket(matKey)
    const c = new T.Color(color), start = b.pos.length / 3
    for (let i = 0; i < rings.length; i++) {
      const [y, rx, rz = rx, z = 0, x = 0, v = 1] = rings[i]
      for (let j = 0; j < n; j++) {
        const a = 2 * PI * j / n, s = sin(a), t = cos(a)
        const px = x + rx * Math.sign(s) * pow(abs(s), square)
        const pz = z + rz * Math.sign(t) * pow(abs(t), square)
        vertex(b, px, y, pz, c, v, jitter)
        if (i) {
          const k = start + i * n + j, h = start + i * n + (j + 1) % n
          b.idx.push(k - n, h - n, k, k, h - n, h)
        }
      }
    }
    const last = start + (rings.length - 1) * n
    for (let j = 2; j < n; j++) b.idx.push(start, start + j, start + j - 1, last, last + j - 1, last + j)
  }

  function ball(matKey, color, x, y, z, w, h = w, d = w, n = 12, jitter = 0.025) {
    loft(matKey, color, [
      [-1, 0.06], [-0.82, 0.56], [-0.45, 0.89], [0, 1.0], [0.45, 0.89], [0.82, 0.56], [1, 0.06]
    ].map(([a, r]) => [y + a * h, r * w, r * d, z, x, 0.90 + a * 0.14]), n, 1, jitter)
  }

  function rod(matKey, color, aPt, bPt, r, t = r, n = 10, jitter = 0.03) {
    const b = bucket(matKey)
    const c = new T.Color(color), p = new T.Vector3(...aPt), q = new T.Vector3(...bPt)
    const axis = q.clone().sub(p)
    if (axis.lengthSq() < 1e-8) return
    axis.normalize()
    const u = new T.Vector3(0, 0, 1)
    if (abs(axis.z) > 0.94) u.set(1, 0, 0)
    u.cross(axis).normalize()
    const v = axis.clone().cross(u), start = b.pos.length / 3
    for (const [center, rad, bright] of [[p, r, 0.96], [q, t, 1.03]]) {
      for (let i = 0; i < n; i++) {
        const theta = 2 * PI * i / n
        const pt = center.clone().addScaledVector(u, rad * cos(theta)).addScaledVector(v, rad * sin(theta))
        vertex(b, pt.x, pt.y, pt.z, c, bright, jitter)
      }
    }
    for (let i = 0; i < n; i++) {
      const k = start + i, h = start + (i + 1) % n
      b.idx.push(k, h, k + n, k + n, h, h + n)
      if (i >= 2) b.idx.push(start, k, k - 1, start + n, k + n - 1, k + n)
    }
  }

  // Smooth curved multi-segment strand/ribbon for natural flowing hair, braids, sashes, scarves!
  function curve(matKey, color, points, radii, n = 8, jitter = 0.02) {
    const b = bucket(matKey)
    const c = new T.Color(color), start = b.pos.length / 3
    const pts = points.map(p => new T.Vector3(...p))
    for (let i = 0; i < pts.length; i++) {
      const prev = pts[max(0, i - 1)], next = pts[min(pts.length - 1, i + 1)]
      const tan = next.clone().sub(prev).normalize()
      const ref = abs(tan.z) > 0.9 ? new T.Vector3(1, 0, 0) : new T.Vector3(0, 0, 1)
      const u = ref.clone().cross(tan).normalize()
      const v = tan.clone().cross(u)
      const r = Array.isArray(radii[i]) ? radii[i] : [radii[i], radii[i]]
      const bright = 0.88 + (i / max(1, pts.length - 1)) * 0.16
      for (let j = 0; j < n; j++) {
        const th = 2 * PI * j / n
        const pt = pts[i].clone().addScaledVector(u, r[0] * cos(th)).addScaledVector(v, r[1] * sin(th))
        vertex(b, pt.x, pt.y, pt.z, c, bright, jitter)
        if (i) {
          const k = start + i * n + j, h = start + i * n + (j + 1) % n
          b.idx.push(k - n, h - n, k, k, h - n, h)
        }
      }
    }
    const last = start + (pts.length - 1) * n
    for (let j = 2; j < n; j++) b.idx.push(start, start + j, start + j - 1, last, last + j - 1, last + j)
  }

  function finish() {
    for (const [matKey, b] of buckets) {
      if (!b.pos.length) continue
      const geo = new T.BufferGeometry()
      geo.setAttribute('position', new T.Float32BufferAttribute(b.pos, 3))
      geo.setAttribute('color', new T.Float32BufferAttribute(b.rgb, 3))
      geo.setAttribute('uv', new T.Float32BufferAttribute(b.uv, 2))
      geo.setIndex(b.idx)
      geo.computeVertexNormals()
      const mat = mats[matKey]
      const mesh = new T.Mesh(geo, mat)
      mesh.castShadow = matKey !== 'glow' && matKey !== 'eye'
      mesh.receiveShadow = matKey !== 'glow'
      parent.add(mesh)
    }
  }

  return { loft, ball, rod, curve, finish }
}

// Default NPC identities mixing Nordic, Oriental/Desert, and Frontier appearances
const outfits = {
  player:   ['m', 0x354d52, 0x3b261b, 0xc4906a, 'knot',   'nordic'],
  trader:   ['f', 0x7e342d, 0x261a16, 0xa8714e, 'braids', 'desert'],
  hunter:   ['f', 0x3c4f38, 0xb88b58, 0xd8a885, 'knot',   'nordic'],
  smith:    ['m', 0x5c3e2c, 0x32241c, 0x9b6b4d, 'bald',   'nordic'],
  guard:    ['m', 0x2a4058, 0x2e231a, 0xc08d6c, 'short',  'frontier'],
  traveler: ['m', 0x8a6a3d, 0x7e766b, 0x9c6b48, 'wrap',   'desert'],
  bandit:   ['m', 0x612720, 0x30221a, 0x91634a, 'short',  'frontier']
}

// Sculpted anatomical head, expressive eyes, Nordic/Desert hair & headgear
function buildHead(head, { skin, hair, style, cloth, female, type, culture }) {
  const b = builder(head)
  const sk = new T.Color(skin)
  const skWarm = sk.clone().lerp(new T.Color(0xc96b58), 0.14)
  const skShadow = shade(skin, 0.72)

  // Smooth anatomical skull & sculpted face silhouette (distinct male jaw vs female taper)
  const jawW = female ? 0.058 : 0.070
  const chinW = female ? 0.032 : 0.044
  const cheekW = female ? 0.083 : 0.089
  const browW = female ? 0.085 : 0.091
  b.loft('skin', skin, [
    [-0.128, chinW * 0.72, 0.036, -0.032, 0, 0.84],
    [-0.110, chinW, 0.052, -0.034, 0, 0.96],
    [-0.086, jawW, 0.070, -0.020, 0, 0.98],
    [-0.050, jawW * 1.12, 0.082, -0.010, 0, 1.00],
    [-0.012, cheekW, 0.088, -0.005, 0, 1.03],
    [0.022, browW, 0.093, -0.004, 0, 1.01],
    [0.062, browW * 1.02, 0.099, 0.006, 0, 1.00],
    [0.098, browW * 0.88, 0.091, 0.012, 0, 0.97],
    [0.126, 0.052, 0.058, 0.014, 0, 0.94],
    [0.138, 0.016, 0.018, 0.014, 0, 0.92]
  ], 22, 0.94, 0.0)

  // Sculpted cheekbones, ears, expressive almond eyes (positioned proudly on facial plane z ~ -0.092..-0.104!)
  const eyeColor = culture === 'nordic' ? 0x457b94 : culture === 'desert' ? 0x6b4520 : 0x566948
  for (const s of [-1, 1]) {
    // Ears
    b.ball('skin', skin, 0.085 * s, -0.008, 0.010, 0.015, 0.032, 0.018, 10, 0.0)
    b.ball('skin', skShadow, 0.090 * s, -0.008, 0.005, 0.007, 0.020, 0.008, 8, 0.0)
    // Orbital shadow & sculpted eyelids proud of front plane
    b.ball('skin', skShadow, s * 0.033, 0.006, -0.091, 0.021, 0.012, 0.007, 10, 0.0)
    b.ball('skin', skin, s * 0.033, 0.013, -0.094, 0.019, 0.005, 0.007, 8, 0.0)
    // Dark lash rim + bright sclera + vivid iris + deep pupil + catchlight sparkle!
    b.ball('hair', black, s * 0.033, 0.009, -0.094, 0.018, 0.004, 0.005, 8, 0.0)
    b.ball('eye', 0xf2ece2, s * 0.033, 0.005, -0.094, 0.0155, 0.0082, 0.0065, 10, 0.0)
    b.ball('eye', eyeColor, s * 0.033, 0.005, -0.099, 0.0082, 0.0072, 0.004, 10, 0.0)
    b.ball('eye', black, s * 0.033, 0.005, -0.1015, 0.0042, 0.0042, 0.0025, 8, 0.0)
    b.ball('eye', 0xffffff, s * 0.033 + 0.003, 0.007, -0.103, 0.002, 0.002, 0.0015, 6, 0.0)
    // Expressive sculpted eyebrows arched cleanly over brow ridge
    b.curve('hair', shade(hair, 0.65), [
      [s * 0.012, female ? 0.024 : 0.020, -0.102],
      [s * 0.035, female ? 0.030 : 0.024, -0.097],
      [s * 0.059, female ? 0.023 : 0.019, -0.083]
    ], [female ? 0.0038 : 0.0058, female ? 0.0042 : 0.0062, 0.0024], 6, 0.01)
    if (female || culture === 'desert') {
      b.ball('metal', culture === 'desert' ? gold : brass, 0.090 * s, -0.044, 0.006, 0.0065, 0.013, 0.0065, 8, 0.0)
    }
  }

  // Sculpted straight nasal bridge & tip proud of face plane
  b.loft('skin', skin, [
    [-0.044, 0.015, 0.011, -0.099, 0, 0.88],
    [-0.034, 0.014, 0.017, -0.111, 0, 1.03],
    [-0.010, 0.009, 0.013, -0.105, 0, 1.02],
    [0.018, 0.009, 0.008, -0.098, 0, 0.98]
  ], 10, 1, 0.0)

  // Sculpted natural upper & lower lips proud of jaw plane
  const lipCol = female ? skWarm.clone().lerp(new T.Color(0x9e4b45), 0.42) : skWarm.clone().lerp(new T.Color(0x8c5244), 0.30)
  b.ball('skin', shade(lipCol, 0.88), 0, -0.066, -0.094, female ? 0.022 : 0.024, 0.0055, 0.008, 10, 0.0)
  b.ball('skin', lipCol, 0, -0.074, -0.093, female ? 0.020 : 0.022, 0.0062, 0.008, 10, 0.0)

  // Masculine sculpted beard (richer Nordic warrior beard vs sleek desert/frontier beard)
  if (!female && type !== 'guard') {
    const nordicBeard = culture === 'nordic' || type === 'smith'
    const beardLen = type === 'smith' ? -0.172 : nordicBeard ? -0.152 : -0.130
    for (const s of [-1, 1]) {
      b.curve('hair', hair, [
        [s * 0.008, -0.055, -0.099],
        [s * 0.032, -0.065, -0.091],
        [s * 0.048, -0.086, -0.077]
      ], [0.007, 0.008, 0.008], 7, 0.02)
      b.curve('hair', shade(hair, 0.92), [
        [s * 0.075, -0.024, -0.022],
        [s * 0.065, -0.076, -0.046],
        [s * 0.034, -0.116, -0.068],
        [s * 0.012, beardLen, -0.062]
      ], [0.012, 0.020, 0.023, nordicBeard ? 0.015 : 0.007], 8, 0.03)
    }
    b.loft('hair', hair, [
      [beardLen - 0.010, 0.020, 0.018, -0.065, 0, 0.86],
      [-0.125, 0.044, 0.036, -0.066, 0, 0.95],
      [-0.088, 0.052, 0.036, -0.070, 0, 0.98]
    ], 12, 1, 0.03)
    if (nordicBeard) {
      b.ball('metal', brass, 0, beardLen + 0.008, -0.068, 0.011, 0.010, 0.011, 8, 0.0)
    }
  }

  // Headgear & Hairstyles
  if (type === 'guard') {
    // Forged steel Norse/Frontier nasal spangenhelm
    b.loft('metal', iron, [
      [-0.045, 0.108, 0.104, 0.024], [0.032, 0.112, 0.116, 0.004],
      [0.098, 0.100, 0.108, 0.006], [0.148, 0.048, 0.052, 0.008], [0.174, 0.010, 0.010, 0.008]
    ], 18, 1, 0.03)
    b.loft('metal', steel, [[0.026, 0.116, 0.120, 0.004], [0.048, 0.116, 0.121, 0.004], [0.055, 0.110, 0.114, 0.004]], 18, 1, 0.02)
    b.rod('metal', steel, [0, -0.046, -0.122], [0, 0.048, -0.112], 0.011, 0.015, 8)
    b.rod('metal', brass, [0, 0.050, -0.114], [0, 0.158, -0.035], 0.010, 0.009, 8)
    for (const s of [-1, 1]) b.rod('metal', iron, [s * 0.090, 0.022, -0.038], [s * 0.076, -0.088, -0.068], 0.030, 0.022, 8)
  } else if (type === 'bandit') {
    // Dark weathered outlaw hood & face wrap
    b.loft('cloth', shade(cloth, 0.45), [
      [-0.142, 0.124, 0.110, 0.032], [0.042, 0.118, 0.124, 0.008],
      [0.122, 0.102, 0.114, 0.022], [0.158, 0.044, 0.056, 0.034]
    ], 16, 0.92, 0.04)
    b.loft('cloth', cloth, [[-0.148, 0.078, 0.096], [-0.060, 0.098, 0.108, -0.004], [-0.024, 0.100, 0.110, -0.004]], 16, 1, 0.04)
  } else if (style === 'wrap') {
    // Authentic Oriental/Desert draped headscarf / nomad turban wrap with flowing side drape & gold band
    const wrapCol = shade(cloth, 1.12)
    const wrapDark = shade(cloth, 0.72)
    b.loft('cloth', wrapCol, [
      [-0.035, 0.094, 0.092, 0.032], [0.036, 0.108, 0.114, 0.008],
      [0.082, 0.118, 0.124, 0.006], [0.124, 0.106, 0.112, 0.008],
      [0.152, 0.064, 0.068, 0.010], [0.162, 0.020, 0.022, 0.010]
    ], 20, 0.94, 0.03)
    // Layered wrapped fold bands & ornate desert gold/brass circlet
    b.loft('cloth', wrapDark, [[0.048, 0.115, 0.122, 0.006], [0.072, 0.122, 0.128, 0.006], [0.088, 0.119, 0.125, 0.006]], 20, 0.95, 0.03)
    b.loft('metal', gold, [[0.056, 0.117, 0.124, 0.005], [0.064, 0.118, 0.125, 0.005]], 20, 1, 0.01)
    // Flowing cloth drape descending behind shoulders & around neck
    b.loft('cloth', wrapCol, [
      [-0.24, 0.118, 0.055, 0.072], [-0.14, 0.112, 0.078, 0.056], [-0.03, 0.098, 0.086, 0.036]
    ], 16, 0.85, 0.03)
    // Soft framing hair wisps visible along temples
    for (const s of [-1, 1]) {
      b.curve('hair', hair, [
        [s * 0.078, 0.042, -0.044], [s * 0.084, -0.015, -0.038], [s * 0.074, -0.068, -0.036]
      ], [0.014, 0.012, 0.006], 7, 0.03)
    }
  } else if (style !== 'bald') {
    // Smooth sculpted hair skullcap volume (zero spiky seams!)
    b.loft('hair', hair, [
      [-0.062, 0.078, 0.070, 0.046], [0.024, 0.097, 0.096, 0.018],
      [0.076, 0.102, 0.110, 0.008], [0.120, 0.082, 0.094, 0.010],
      [0.145, 0.042, 0.048, 0.014], [0.152, 0.012, 0.014, 0.014]
    ], 20, 0.95, 0.035)

    // Layered sculpted hair waves sweeping smoothly from forehead/parting back over crown
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * PI * 2
      const sx = sin(a), cz = cos(a)
      const col = shade(hair, 0.86 + 0.24 * sin(i * 7.3) ** 2)
      const startY = cz < -0.45 ? 0.064 : cz < 0.05 ? 0.025 : -0.042
      const p0 = [sx * 0.086, startY, cz * 0.095 + 0.005]
      const p1 = [sx * 0.094, 0.092, cz * 0.102 + 0.010]
      const p2 = [sx * 0.042, 0.138, cz * 0.054 + 0.016]
      b.curve('hair', col, [p0, p1, p2], [0.013, 0.020, 0.015], 7, 0.03)

      // Long flowing waves draping smoothly over shoulders & back!
      if (style === 'long' && cz > -0.35) {
        const wave = sin(i * 2.1) * 0.016
        b.curve('hair', col, [
          [sx * 0.092, 0.055, cz * 0.098 + 0.012],
          [sx * 0.105, -0.045, cz * 0.104 + 0.034],
          [sx * 0.114 + wave, -0.175, cz * 0.106 + 0.068],
          [sx * 0.110 - wave, -0.305 + abs(sx) * 0.06, cz * 0.094 + 0.096]
        ], [0.022, 0.024, 0.021, 0.008], 7, 0.03)
      }
    }

    if (style === 'knot') {
      // Warrior topknot / braided bun with brass hair cuff
      b.ball('hair', hair, 0, 0.082, 0.122, 0.056, 0.052, 0.056, 14, 0.04)
      b.loft('metal', brass, [[0.068, 0.042, 0.042, 0.105], [0.082, 0.044, 0.044, 0.108]], 12, 1, 0.02)
      // Flowing ponytail lock descending cleanly from knot
      b.curve('hair', shade(hair, 0.94), [
        [0, 0.072, 0.136], [0, -0.025, 0.158], [0, -0.145, 0.168], [0, -0.245, 0.162]
      ], [0.030, 0.034, 0.026, 0.009], 10, 0.03)
    }

    if (style === 'braids') {
      // Twin sculpted Nordic warrior braids draping over chest/shoulders + braided crown band!
      b.loft('hair', shade(hair, 0.90), [[0.076, 0.106, 0.112, 0.008], [0.094, 0.105, 0.111, 0.008]], 18, 1, 0.04)
      for (const s of [-1, 1]) {
        for (let k = 0; k < 8; k++) {
          const t = k / 7
          const bx = s * (0.096 + t * 0.042)
          const by = 0.025 - t * 0.34
          const bz = 0.015 - t * 0.065 + sin(k * 1.4) * 0.008
          const r = 0.024 - t * 0.010
          b.ball('hair', shade(hair, k % 2 ? 0.92 : 1.06), bx, by, bz, r, r * 1.25, r, 8, 0.02)
          if (k === 6) b.ball('metal', brass, bx, by - 0.012, bz, r * 1.15, 0.010, r * 1.15, 8, 0.0)
        }
      }
      // Back center braid
      for (let k = 0; k < 7; k++) {
        const t = k / 6
        b.ball('hair', shade(hair, k % 2 ? 0.9 : 1.04), 0, 0.02 - t * 0.31, 0.108 + t * 0.035, 0.028 - t * 0.012, 0.032, 0.025 - t * 0.010, 8, 0.02)
      }
    }
  }

  b.finish()
}

// Realistic Male & Female Humanoid with Cultural Dark-Fantasy Wardrobe
function buildHuman(root, type, look) {
  const [bDef, cDef, hDef, sDef, stDef, culDef] = outfits[type]
  const female = (look.body ?? bDef) === 'f'
  const cloth = look.cloth ?? cDef
  const hair = look.hair ?? hDef
  const skin = look.skin ?? sDef
  const style = look.style ?? stDef
  const culture = look.culture ?? culDef ?? 'nordic'

  const clothDark = shade(cloth, 0.68)
  const clothLight = shade(cloth, 1.18)
  const accentMetal = culture === 'desert' ? gold : brass
  const furCol = type === 'bandit' ? 0x3b3026 : culture === 'nordic' ? 0x7a6a58 : 0x5c4c3c
  const jerkinCol = type === 'smith' ? 0x5b3724 : culture === 'desert' ? 0x593a26 : 0x452d21

  // Realistic anatomical proportions (~1.80 m male, ~1.69 m female)
  const hipY = female ? 0.91 : 0.96
  const hips = group(root, 'hips', 0, hipY)
  const body = group(hips, 'body')
  if (female) root.scale.set(0.94, 0.95, 0.94)
  if (type === 'smith') root.scale.set(1.10, 1.03, 1.05)

  const b = builder(body)

  // Sculpted neck & collarbone
  b.loft('skin', skin, [
    [0.50, female ? 0.068 : 0.078, female ? 0.064 : 0.074, -0.004, 0, 0.92],
    [0.57, female ? 0.056 : 0.066, female ? 0.056 : 0.066, -0.008, 0, 0.98],
    [0.645, female ? 0.053 : 0.063, female ? 0.054 : 0.064, -0.014, 0, 1.0]
  ], 16, 1, 0.0)

  // Sculpted Dark-Fantasy Tunic Skirt / Layered Coat Tails (anatomical hip flare)
  const hipW = female ? 0.195 : 0.184
  const waistW = female ? 0.132 : 0.156
  const chestW = female ? 0.168 : 0.206
  const chestD = female ? 0.138 : 0.136

  // Lower tunic / desert robe hem
  b.loft('cloth', cloth, [
    [-0.18, hipW * 1.18, 0.148, 0.004, 0, 0.80],
    [-0.14, hipW * 1.15, 0.145, 0.004, 0, 0.94],
    [-0.04, hipW * 1.04, 0.136, 0.002, 0, 0.98],
    [0.05, waistW * 1.12, 0.118, 0, 0, 1.0]
  ], 20, 0.86, 0.03)
  // Embroidered lower hem border
  b.loft('cloth', culture === 'desert' ? gold : trimGold, [
    [-0.175, hipW * 1.19, 0.150, 0.004], [-0.158, hipW * 1.18, 0.149, 0.004]
  ], 20, 0.86, 0.02)

  // Upper Torso Tunic Base
  b.loft('cloth', cloth, [
    [0.045, waistW * 1.05, 0.108],
    [0.14, waistW, 0.104],
    [0.24, female ? 0.148 : 0.172, female ? 0.118 : 0.122],
    [0.34, chestW, chestD, female ? -0.012 : -0.004],
    [0.44, female ? 0.176 : 0.214, 0.128],
    [0.505, female ? 0.154 : 0.184, 0.108],
    [0.545, female ? 0.088 : 0.102, 0.086]
  ], 20, 0.92, 0.03)

  // Sculpted Leather Cuirass / Jerkin Vest (distinct fit for male/female & culture)
  b.loft('leather', jerkinCol, [
    [0.125, waistW * 1.06, 0.112],
    [0.22, female ? 0.154 : 0.178, female ? 0.126 : 0.128, -0.004],
    [0.34, chestW * 1.04, chestD * 1.08, female ? -0.016 : -0.008],
    [0.445, female ? 0.178 : 0.216, 0.132, -0.004],
    [0.502, female ? 0.158 : 0.188, 0.112]
  ], 20, 0.90, 0.035)

  // Layered Waist Belt (Leather + Desert woven waist sash if Desert culture!)
  if (culture === 'desert') {
    b.loft('cloth', clothLight, [
      [0.032, waistW * 1.24, 0.128], [0.085, waistW * 1.26, 0.132], [0.138, waistW * 1.18, 0.125]
    ], 20, 0.90, 0.03)
    b.loft('metal', gold, [[0.042, waistW * 1.26, 0.130], [0.052, waistW * 1.27, 0.131]], 20, 0.92, 0.01)
    // Flowing diagonal desert sash hanging from hip
    b.curve('cloth', clothLight, [
      [0.13, 0.08, -0.10], [0.17, -0.06, -0.09], [0.19, -0.22, -0.07], [0.18, -0.35, -0.05]
    ], [[0.045, 0.016], [0.052, 0.014], [0.055, 0.012], [0.042, 0.008]], 8, 0.03)
  }
  b.loft('leather', leatherDark, [
    [0.048, waistW * 1.18, 0.124], [0.078, waistW * 1.21, 0.127], [0.118, waistW * 1.14, 0.122]
  ], 20, 0.92, 0.03)
  b.ball('metal', accentMetal, 0, 0.082, -0.130, 0.038, 0.028, 0.010, 10, 0.01)
  b.ball('leather', leatherDark, 0, 0.082, -0.136, 0.024, 0.016, 0.006, 8, 0.01)

  // Crossed Leather Baldric Harness + Brass Brooches + Belt Pouches
  const span = female ? 0.156 : 0.148
  for (const d of [-1, 1]) {
    for (const dir of [-1, 1]) {
      const col = dir > 0 ? leatherDark : leatherWarm
      b.curve('leather', col, [
        [dir * 0.12, 0.11, d * 0.105],
        [dir * 0.01, 0.28, d * span],
        [-dir * 0.06, 0.39, d * (span - 0.012)],
        [-dir * 0.135, 0.49, d * 0.095]
      ], [0.018, 0.019, 0.019, 0.017], 8, 0.03)
    }
    // Ornate central baldric clasp
    b.ball('metal', accentMetal, 0, 0.285, (span + 0.016) * d, 0.024, 0.028, 0.009, 10, 0.01)
    // Belt travel pouches at hips
    const px = (female ? 0.135 : 0.148) * d
    b.loft('leather', leatherWarm, [
      [-0.01, 0.034, 0.038, -0.082, px], [0.018, 0.044, 0.044, -0.082, px], [0.082, 0.042, 0.044, -0.082, px]
    ], 10, 0.65, 0.03)
    b.ball('metal', accentMetal, px, 0.050, -0.130, 0.008, 0.008, 0.006, 8, 0.0)
  }

  // Smith leather apron / Trader layered skirt
  if (type === 'smith') {
    b.loft('leather', leatherDark, [[-0.32, 0.20, 0.075, -0.104], [0.02, 0.18, 0.055, -0.102], [0.38, 0.145, 0.052, -0.114]], 12, 0.68, 0.04)
  }
  if (type === 'trader') {
    b.loft('cloth', cloth, [[-0.48, 0.24, 0.19], [-0.42, 0.245, 0.195], [-0.02, 0.195, 0.15]], 18, 0.9, 0.03)
  }

  // Cultural Shoulder Mantle / Collar (Nordic thick wolf fur vs Desert draped woven shawl vs Frontier cowl)
  if (culture === 'nordic') {
    // Layered dark wool cowl + thick realistic sculpted wolf-fur shoulder mantle!
    b.loft('cloth', clothDark, [[0.43, chestW * 1.02, 0.144], [0.51, chestW * 1.12, 0.152], [0.57, 0.135, 0.116]], 18, 0.9, 0.03)
    b.loft('fur', furCol, [
      [0.42, chestW * 1.24, 0.172, 0.008, 0, 0.85],
      [0.48, chestW * 1.28, 0.176, 0.008, 0, 1.02],
      [0.54, chestW * 1.10, 0.154, 0.006, 0, 1.06],
      [0.58, 0.128, 0.118, 0.004, 0, 0.96]
    ], 22, 0.92, 0.08)
    // Layered fur shoulder tufts catching rim light
    for (let i = 0; i < 36; i++) {
      const a = 2 * PI * i / 36
      const fx = (chestW * 1.16) * sin(a), fz = 0.152 * cos(a) + 0.006
      const fCol = shade(furCol, 0.65 + 0.45 * cos(i * 19) ** 2)
      b.rod('fur', fCol, [fx * 0.84, 0.545 + 0.015 * sin(i * 5), fz * 0.88], [fx * 1.18, 0.435 + 0.02 * cos(i * 3), fz * 1.22], 0.030, 0.005, 6, 0.06)
    }
    // Twin forged Nordic bronze cloak brooches
    for (const s of [-1, 1]) {
      b.ball('metal', brass, s * 0.125, 0.445, -0.142, 0.030, 0.030, 0.012, 10, 0.01)
      b.ball('cloth', 0x2a5656, s * 0.125, 0.445, -0.152, 0.016, 0.016, 0.008, 8, 0.0)
    }
  } else if (culture === 'desert') {
    // Layered Oriental/Desert draped woven shoulder shawl & ornate gold-trimmed collar!
    b.loft('cloth', clothLight, [
      [0.41, chestW * 1.22, 0.165, 0.005],
      [0.47, chestW * 1.25, 0.168, 0.005],
      [0.54, chestW * 1.04, 0.148, 0.002],
      [0.59, 0.112, 0.106, -0.002]
    ], 22, 0.92, 0.03)
    b.loft('metal', gold, [[0.415, chestW * 1.23, 0.167, 0.005], [0.430, chestW * 1.24, 0.168, 0.005]], 22, 0.92, 0.01)
    // Asymmetric draped cloth fold crossing left shoulder over chest
    b.curve('cloth', clothLight, [
      [-0.16, 0.49, 0.06], [-0.14, 0.48, -0.11], [-0.02, 0.36, -0.155], [0.12, 0.18, -0.135]
    ], [[0.065, 0.024], [0.072, 0.024], [0.065, 0.020], [0.048, 0.015]], 10, 0.02)
    b.ball('metal', gold, -0.13, 0.46, -0.135, 0.028, 0.028, 0.012, 10, 0.01)
    b.ball('cloth', 0x246b68, -0.13, 0.46, -0.146, 0.015, 0.015, 0.008, 8, 0.0)
  } else {
    // Classic Frontier Ranger folded cloth cowl & dark pelt trim
    b.loft('cloth', clothDark, [[0.42, chestW * 1.05, 0.150], [0.49, chestW * 1.18, 0.158], [0.56, 0.145, 0.124], [0.595, 0.106, 0.098]], 18, 0.92, 0.03)
    b.loft('fur', furCol, [[0.495, chestW * 1.18, 0.160], [0.545, chestW * 1.08, 0.146]], 18, 0.92, 0.06)
    b.ball('metal', brass, 0.125, 0.452, -0.138, 0.028, 0.028, 0.012, 10, 0.01)
  }
  b.finish()

  // Flowing Travelling Mantle / Cloak (separate pivot for smooth wind & locomotion sway)
  const cloak = group(body, 'cloak', 0, 0.49, 0.112)
  const cape = builder(cloak)
  const hem = type === 'guard' ? -0.94 : culture === 'desert' ? -0.84 : -0.78
  const folds = [
    [hem, 0.265, 0.026, 0.118], [hem + 0.025, 0.262, 0.026, 0.115],
    [-0.50, 0.222, 0.032, 0.082], [-0.22, 0.200, 0.038, 0.068],
    [-0.04, 0.210, 0.042, 0.026], [0.045, 0.168, 0.032, 0.004]
  ]
  cape.loft('cloth', shade(cloth, 0.84), folds, 18, 0.72, 0.03)
  // Embroidered golden/bronze cloak border & subtle Frontier diamond emblem on back
  for (const d of [-1, 1]) {
    cape.curve('cloth', culture === 'desert' ? gold : trimGold,
      folds.map(([y, w, r, z]) => [d * w * 0.93, y, z + r * 0.65]),
      folds.map(() => 0.006), 6, 0.01)
    cape.rod('cloth', culture === 'desert' ? gold : trimGold, [0, hem + 0.035, 0.145], [d * 0.238, hem + 0.035, 0.132], 0.006, 0.006, 6)
    cape.rod('metal', accentMetal, [0, -0.15, 0.105], [d * 0.062, -0.23, 0.114], 0.007, 0.007, 6)
    cape.rod('metal', accentMetal, [0, -0.32, 0.112], [d * 0.062, -0.23, 0.114], 0.007, 0.007, 6)
  }
  if (type === 'traveler' || type === 'hunter') {
    // Weathered leather backpack & bedroll
    cape.loft('leather', leatherDark, [[-0.36, 0.125, 0.082, 0.142], [-0.32, 0.138, 0.086, 0.142], [-0.09, 0.128, 0.084, 0.136], [-0.07, 0.118, 0.080, 0.130]], 14, 0.62, 0.03)
    cape.rod('cloth', 0x8b7b63, [-0.175, -0.044, 0.155], [0.175, -0.044, 0.155], 0.068, 0.068, 10)
    for (const x of [-0.09, 0.09]) cape.rod('leather', leatherDark, [x, -0.032, 0.155], [x, -0.056, 0.155], 0.074, 0.074, 10)
  }
  cape.finish()

  // Equipable Layered Steel & Leather Armor Cuirass (toggled by equip())
  const armor = builder(group(body, 'plate'))
  armor.loft('metal', iron, [
    [0.13, waistW * 1.12, 0.124], [0.22, female ? 0.164 : 0.188, 0.138, -0.006],
    [0.35, chestW * 1.09, chestD * 1.18, -0.014], [0.45, female ? 0.184 : 0.220, 0.144, -0.006],
    [0.50, female ? 0.164 : 0.194, 0.122]
  ], 18, 0.90, 0.025)
  for (let i = 0; i < 3; i++) {
    armor.loft('metal', steel, [
      [0.155 + 0.048 * i, (waistW + 0.018) + 0.008 * i, 0.136 + 0.010 * i, -0.005],
      [0.185 + 0.048 * i, (waistW + 0.012) + 0.007 * i, 0.131 + 0.010 * i, -0.005]
    ], 18, 0.92, 0.02)
  }
  for (const d of [-1, 1]) armor.rod('metal', brass, [0, 0.285, -0.172], [d * 0.142, 0.420, -0.136], 0.011, 0.011, 8)
  armor.finish()

  // Sculpted Head & Neck Pivot
  buildHead(group(body, 'head', 0, 0.695, -0.020), { skin, hair, cloth, style, female, type, culture })

  // Realistic Sculpted Limbs: Fuller Athletic Thighs, Calves, Sleek Boots, Tucked Shoulders
  const legSpread = female ? 0.098 : 0.108
  const armSpread = female ? 0.186 : 0.220
  const upperLegLen = hipY * 0.48
  const lowerLegLen = hipY * 0.52

  for (const d of [-1, 1]) {
    // Thigh (anatomical taper into knee)
    const thigh = group(hips, 'leg' + d, legSpread * d, 0, 0)
    const high = builder(thigh)
    const thW = female ? 0.086 : 0.094
    high.loft('cloth', culture === 'desert' ? 0x453930 : 0x332b26, [
      [-upperLegLen - 0.01, thW * 0.66, thW * 0.68],
      [-upperLegLen * 0.72, thW * 0.84, thW * 0.86],
      [-upperLegLen * 0.36, thW * 0.98, thW * 1.02],
      [-upperLegLen * 0.08, thW * 1.02, thW * 1.08],
      [0.02, thW * 0.82, thW * 0.86]
    ], 16, 0.95, 0.03)
    // Leather thigh strap
    high.loft('leather', leatherDark, [[-upperLegLen * 0.68, thW * 0.88, thW * 0.90], [-upperLegLen * 0.60, thW * 0.91, thW * 0.93]], 14, 0.95, 0.02)
    high.finish()

    // Shin, Sculpted Calf & Streamlined Dark-Fantasy Leather Boot (NO clunky cylinder feet!)
    const shin = builder(group(thigh, 'shin' + d, 0, -upperLegLen, 0))
    const calfW = female ? 0.062 : 0.072
    const bootTop = -0.04
    const ankleY = -lowerLegLen + 0.10
    const soleY = -lowerLegLen

    // Knee leather guard cap
    shin.ball('leather', leatherWarm, 0, -0.008, -0.046, calfW * 0.86, 0.052, 0.032, 10, 0.03)
    // Sculpted tall riding boot shaft following anatomical calf -> slender ankle taper
    shin.loft('leather', leatherDark, [
      [ankleY, calfW * 0.64, calfW * 0.72, -0.004],
      [ankleY + 0.09, calfW * 0.78, calfW * 0.84, 0.004],
      [-lowerLegLen * 0.36, calfW * 0.96, calfW * 1.02, 0.006],
      [bootTop - 0.05, calfW * 0.98, calfW * 1.00, 0.002],
      [bootTop, calfW * 1.02, calfW * 1.02, 0.002]
    ], 16, 0.95, 0.03)

    // Cultural boot cuff (Nordic wolf-fur cuff vs Desert wrapped linen puttees vs Frontier leather cuff)
    if (culture === 'nordic') {
      shin.loft('fur', furCol, [
        [bootTop - 0.06, calfW * 1.12, calfW * 1.14], [bootTop, calfW * 1.16, calfW * 1.18], [bootTop + 0.02, calfW * 1.04, calfW * 1.06]
      ], 16, 0.95, 0.07)
    } else if (culture === 'desert') {
      for (let w = 0; w < 4; w++) {
        const wy = ankleY + 0.06 + w * 0.072
        shin.loft('cloth', clothLight, [[wy, calfW * 0.95, calfW * 0.98], [wy + 0.036, calfW * 0.98, calfW * 1.01]], 14, 0.95, 0.03)
      }
    } else {
      for (const y of [ankleY + 0.04, bootTop - 0.06]) {
        shin.loft('leather', trimGold, [[y, calfW * 1.00, calfW * 1.02], [y + 0.022, calfW * 1.02, calfW * 1.04]], 14, 0.95, 0.02)
      }
    }

    // Streamlined realistic foot & stitched boot sole resting squarely at y = soleY (0 in world!)
    shin.loft('leather', black, [
      [soleY, calfW * 0.76, 0.112, -0.044],
      [soleY + 0.024, calfW * 0.80, 0.116, -0.044]
    ], 14, 0.78, 0.02)
    shin.loft('leather', leatherWarm, [
      [soleY + 0.022, calfW * 0.80, 0.115, -0.044],
      [soleY + 0.056, calfW * 0.74, 0.106, -0.040],
      [soleY + 0.082, calfW * 0.68, 0.088, -0.026],
      [ankleY + 0.01, calfW * 0.64, calfW * 0.72, -0.004]
    ], 14, 0.82, 0.03)
    shin.finish()

    // Shoulder & Upper Arm
    const shoulder = group(body, 'arm' + d, armSpread * d, 0.455, 0)
    const sleeve = builder(shoulder)
    const armW = female ? 0.050 : 0.062
    sleeve.loft('cloth', cloth, [
      [-0.29, armW * 0.82, armW * 0.84],
      [-0.17, armW * 0.94, armW * 0.96],
      [-0.06, armW * 1.04, armW * 1.06],
      [0.015, armW * 0.98, armW * 1.04],
      [0.065, armW * 0.56, armW * 0.68]
    ], 14, 0.95, 0.03)
    // Layered leather shoulder pauldrons
    sleeve.loft('leather', jerkinCol, [
      [-0.105, armW * 1.14, armW * 1.20],
      [-0.015, armW * 1.20, armW * 1.24],
      [0.052, armW * 0.98, armW * 1.06],
      [0.072, armW * 0.42, armW * 0.64]
    ], 14, 0.92, 0.03)
    sleeve.loft('metal', accentMetal, [[-0.112, armW * 1.16, armW * 1.22], [-0.098, armW * 1.17, armW * 1.23]], 14, 0.92, 0.01)
    sleeve.ball('metal', accentMetal, d * armW * 1.24, -0.048, 0, 0.010, 0.016, 0.016, 8, 0.0)
    sleeve.finish()

    // Equipable Forged Steel Layered Shoulder Pauldron (toggled by equip())
    const mail = builder(group(shoulder, 'mail' + d))
    for (let j = 0; j < 3; j++) {
      const v = -0.155 + j * 0.052, w = armW * 1.32 + j * 0.005
      mail.loft('metal', j === 2 ? steel : iron, [
        [v, w, w * 1.12], [v + 0.014, w + 0.004, w * 1.12],
        [v + 0.062, w * 0.94, w * 1.04], [v + 0.112, w * 0.52, w * 0.68]
      ], 14, 0.88, 0.02)
      mail.loft('metal', brass, [[v, w + 0.002, w * 1.14], [v + 0.010, w + 0.004, w * 1.15]], 14, 0.88, 0.01)
    }
    mail.finish()

    // Forearm, Leather/Bronze Vambrace & Sculpted Gloved Hand
    const elbow = group(shoulder, 'fore' + d, 0, -0.295, 0)
    const bracer = builder(elbow)
    const foreW = female ? 0.042 : 0.050
    bracer.loft('skin', skin, [
      [-0.255, foreW * 0.66, foreW * 0.68],
      [-0.10, foreW * 0.92, foreW * 0.96],
      [-0.03, foreW * 0.98, foreW * 1.00],
      [0.02, foreW * 0.94, foreW * 0.96]
    ], 14, 0.95, 0.0)
    bracer.loft('leather', leatherDark, [
      [-0.242, foreW * 0.80, foreW * 0.84],
      [-0.175, foreW * 0.90, foreW * 0.94],
      [-0.065, foreW * 1.06, foreW * 1.10]
    ], 14, 0.95, 0.03)
    for (const [y, s] of [[-0.236, 0.86], [-0.145, 0.98], [-0.082, 1.09]]) {
      bracer.loft('metal', accentMetal, [[y, foreW * s, foreW * (s + 0.04)], [y + 0.016, foreW * (s + 0.01), foreW * (s + 0.05)]], 14, 0.95, 0.01)
    }
    // Sculpted leather fingerless/full glove & thumb
    bracer.loft('leather', leatherWarm, [
      [-0.328, foreW * 0.56, foreW * 0.62, -0.006],
      [-0.300, foreW * 0.78, foreW * 0.86, -0.004],
      [-0.258, foreW * 0.76, foreW * 0.80, 0]
    ], 12, 0.78, 0.02)
    bracer.ball('leather', leatherWarm, -d * foreW * 0.62, -0.285, -foreW * 0.72, foreW * 0.36, foreW * 0.68, foreW * 0.40, 8, 0.02)
    bracer.finish()

    group(elbow, d === 1 ? 'grip' : 'pull', 0, -0.305, -0.028)
  }
}

// Upgraded PBR Weapons, Tools & Glowing Torch
function prop(id) {
  if (props.has(id)) return props.get(id).clone()
  const root = group(null, id)
  const b = builder(root)
  if (id === 'bow') {
    for (const d of [-1, 1]) {
      b.curve('leather', 0x6b472b, [
        [0, 0, 0], [0, d * 0.28, 0.035], [0, d * 0.56, 0.165], [0, d * 0.65, 0.185]
      ], [0.021, 0.019, 0.013, 0.008], 10, 0.03)
      b.rod('metal', brass, [0, d * 0.59, 0.175], [0, d * 0.655, 0.185], 0.012, 0.006, 8)
    }
    b.rod('leather', leatherDark, [0, -0.08, 0], [0, 0.08, 0], 0.024, 0.024, 10)
    for (const d of [-1, 1]) {
      const cord = builder(group(root, 'cord' + d, 0, d * 0.625, 0.182))
      cord.rod('cloth', 0xe6d3b0, [0, 0, 0], [0, 1, 0], 0.003, 0.003, 6)
      cord.finish()
    }
  } else if (id === 'sword') {
    // Forged Frontier Steel Longsword with fuller & brass crossguard/pommel
    b.ball('metal', brass, 0, -0.17, 0, 0.032, 0.044, 0.032, 10)
    b.rod('leather', leatherDark, [0, -0.155, 0], [0, 0.145, 0], 0.021, 0.021, 10)
    for (const d of [-1, 1]) b.rod('metal', brass, [0, 0.132, 0], [0, 0.098, d * 0.148], 0.025, 0.011, 8)
    b.loft('metal', steel, [
      [0.142, 0.013, 0.042], [0.22, 0.012, 0.045], [0.92, 0.008, 0.028], [1.05, 0.001, 0.001]
    ], 4, 1, 0.01)
    b.rod('metal', iron, [0, 0.16, 0], [0, 0.86, 0], 0.015, 0.008, 6)
  } else if (id === 'spear') {
    b.rod('leather', 0x6f4b2e, [0, -0.76, 0], [0, 1.20, 0], 0.022, 0.017, 10)
    b.loft('metal', steel, [[1.12, 0.020, 0.022], [1.24, 0.016, 0.064], [1.52, 0.002, 0.001]], 4, 1, 0.01)
    b.rod('metal', brass, [0, 1.08, 0], [0, 1.15, 0], 0.025, 0.025, 10)
  } else if (id === 'torch') {
    b.rod('leather', 0x5c3e26, [0, -0.15, 0], [0, 0.48, 0], 0.019, 0.035, 10)
    b.loft('metal', iron, [[0.38, 0.036], [0.48, 0.068], [0.52, 0.064]], 10)
    const flame = builder(group(root, 'flame', 0, 0.495, 0))
    flame.loft('glow', 0xff8524, [[0, 0.042], [0.06, 0.066], [0.23, 0.003, 0.005, 0.03]], 8, 1, 0)
    flame.ball('glow', 0xfff0a4, 0, 0.065, 0, 0.046, 0.064, 0.046, 8, 0)
    flame.finish()
  } else {
    b.rod('leather', 0x6c4a2e, [0, -0.24, 0], [0, 0.56, 0], 0.024, 0.022, 10)
    if (id === 'pick') {
      for (const d of [-1, 1]) {
        b.rod('metal', iron, [0, 0.48, 0], [0, 0.45, d * 0.14], 0.042, 0.030, 8)
        b.rod('metal', steel, [0, 0.45, d * 0.14], [0, 0.385, d * 0.245], 0.031, 0.004, 8)
      }
    } else {
      b.rod('metal', iron, [0, 0.468, 0.082], [0, 0.470, -0.112], 0.040, 0.056, 8)
      b.loft('metal', steel, [
        [0.335, 0.008, 0.025, -0.178], [0.398, 0.032, 0.066, -0.114],
        [0.522, 0.034, 0.072, -0.116], [0.560, 0.008, 0.024, -0.172]
      ], 10, 0.65, 0.02)
    }
    b.rod('leather', leatherDark, [0, -0.13, 0], [0, 0.135, 0], 0.028, 0.028, 10)
  }
  b.finish()
  props.set(id, root)
  return root.clone()
}

// Upgraded PBR Wildlife (Red Stag Deer, Timber Wolf, Alpha "Der Aschengraue")
function buildAnimal(root, type) {
  const deer = type === 'deer', alpha = type === 'alpha'
  const fur = deer ? 0x8e5432 : alpha ? 0x3b3838 : 0x5c5b53
  const mantle = deer ? 0x673920 : alpha ? 0x1e1f22 : 0x3a3b3b
  const light = deer ? 0xcba177 : 0xa59a86
  const height = deer ? 0.90 : 0.65, pelvis = group(root, 'hips', 0, height)
  const b = builder(pelvis)
  if (alpha) root.scale.setScalar(1.43)

  b.loft('fur', fur, [
    [-0.22, 0.08, 0.26, -0.14, 0, 0.65], [-0.14, 0.16, 0.47, -0.06, 0, 0.82],
    [-0.01, 0.19, 0.55], [0.12, 0.175, 0.53], [0.21, 0.11, 0.44], [0.235, 0.05, 0.36]
  ], 16, 1, 0.05)
  b.loft('fur', mantle, [[0.11, 0.138, 0.46], [0.18, 0.152, 0.48], [0.24, 0.072, 0.40]], 14, 1, 0.06)
  b.ball('fur', light, 0, -0.092, -0.365, 0.124, 0.148, 0.132, 10, 0.05)

  const ny = deer ? 0.43 : 0.165, nz = deer ? -0.635 : -0.705
  b.rod('fur', fur, [0, 0.015, -0.35], [0, ny, nz], 0.205, deer ? 0.104 : 0.146, 12, 0.05)
  b.rod('fur', light, [0, -0.085, -0.42], [0, ny - 0.045, nz - 0.032], 0.132, 0.088, 10, 0.04)
  if (!deer) {
    for (let i = 0; i < 6; i++) {
      const u = i * 0.048
      b.rod('fur', mantle, [0, 0.15, -0.38 - u], [0, 0.32, -0.25 - u], 0.098, 0.006, 7, 0.06)
      for (const d of [-1, 1]) b.rod('fur', mantle, [d * 0.125, 0.12, -0.37 - u], [d * 0.235, -0.09, -0.18 - u], 0.075, 0.006, 7, 0.06)
    }
  }
  b.finish()

  const tail = builder(group(pelvis, 'tail', 0, 0.127, 0.478))
  if (deer) tail.rod('fur', light, [0, 0, 0], [0, -0.14, 0.10], 0.050, 0.018, 8)
  else {
    tail.curve('fur', mantle, [[0, 0, 0], [0, -0.19, 0.29], [0, -0.44, 0.47], [0, -0.54, 0.56]], [0.046, 0.082, 0.044, 0.010], 10, 0.05)
  }
  tail.finish()

  const head = builder(group(pelvis, 'head', 0, ny, nz))
  head.ball('fur', fur, 0, 0.018, -0.056, 0.126, 0.136, 0.164, 14, 0.04)
  head.rod('fur', fur, [0, 0.010, -0.114], [0, -0.044, -0.298], 0.100, 0.056, 12, 0.04)
  head.rod('fur', light, [0, -0.084, -0.110], [0, -0.118, -0.264], 0.072, 0.038, 10, 0.04)
  head.ball('leather', black, 0, -0.038, -0.308, 0.052, 0.040, 0.036, 10, 0.01)
  for (const d of [-1, 1]) {
    head.ball('eye', black, 0.084 * d, 0.032, -0.156, 0.030, 0.022, 0.022, 10, 0.0)
    head.ball(alpha ? 'glow' : 'eye', deer ? 0x6a4326 : alpha ? 0xff7b28 : 0xf4ae34, 0.094 * d, 0.035, -0.170, 0.014, 0.014, 0.014, 8, 0.0)
    head.rod('fur', mantle, [0.048 * d, 0.062, -0.164], [0.116 * d, 0.066, -0.117], 0.024, 0.018, 8)
    head.rod('fur', fur, [d * 0.088, 0.098, -0.018], [d * (deer ? 0.238 : 0.126), deer ? 0.19 : 0.246, 0.016], 0.052, 0.008, 8)
    if (deer) {
      const bone = 0xa8865b
      head.curve('leather', bone, [
        [d * 0.062, 0.122, -0.046], [d * 0.142, 0.268, -0.055], [d * 0.260, 0.428, 0.110], [d * 0.215, 0.542, 0.195]
      ], [0.028, 0.022, 0.017, 0.004], 8, 0.03)
      for (let j = 0; j < 3; j++) {
        head.rod('leather', bone, [d * (0.14 + 0.052 * j), 0.264 + 0.07 * j, -0.056 + 0.074 * j],
          [d * (0.12 + 0.099 * j), 0.401 + 0.094 * j, -0.154 + 0.084 * j], 0.016, 0.003, 6)
      }
    } else {
      for (let i = 0; i < 3; i++) head.rod('eye', 0xeae4d6, [d * (0.064 - i * 0.011), -0.076, -0.182 - i * 0.039], [d * (0.059 - i * 0.009), -0.146, -0.184 - i * 0.039], 0.011, 0.002, 6)
      head.rod('fur', mantle, [d * 0.072, -0.011, -0.032], [d * 0.166, -0.163, 0.086], 0.082, 0.008, 8)
    }
  }
  head.finish()

  for (let i = 0; i < 4; i++) {
    const back = i >= 2, d = i % 2 ? 1 : -1, lz = back ? 0.307 : -0.338, lh = height * 0.5
    const leg = group(pelvis, 'leg' + i, d * 0.113, 0, lz)
    const a = builder(leg)
    a.ball('fur', fur, 0, -0.038, 0, 0.094, 0.218, back ? 0.144 : 0.120, 10, 0.05)
    const bend = back ? -0.059 : 0.046
    a.rod('fur', fur, [0, -0.084, 0], [0, -lh, bend], 0.088, 0.040, 10, 0.04)
    a.finish()
    const foot = builder(group(leg, 'shin' + i, 0, -lh, bend))
    const knee = back ? 0.132 : -0.019
    foot.rod('fur', fur, [0, 0, 0], [0, -lh * 0.395, knee], 0.048, 0.032, 8)
    foot.rod('fur', deer ? leatherDark : light, [0, -lh * 0.395, knee], [0, -lh + 0.048, -bend], 0.034, 0.028, 8)
    foot.ball(deer ? 'leather' : 'fur', deer ? black : light, 0, -lh + 0.044, -bend - 0.026, deer ? 0.038 : 0.054, 0.045, deer ? 0.066 : 0.078, 8)
    foot.finish()
  }
}

// Monumental Ancient Tech-Ruin Sentinel ("Hüter der Schwelle")
// Carved dark basalt plates, tarnished bronze conduits, pulsing blooming cyan energy core!
function buildGuardian(root) {
  const stone = 0x525855, rock = 0x2f3536, gilt = 0xb58d52, jade = 0x3ef8e4
  const hips = group(root, 'hips', 0, 0.94), body = group(hips, 'body')
  root.scale.set(2.42, 1.96, 2.1)
  const chest = builder(body)
  chest.loft('stone', rock, [[-0.128, 0.175, 0.132], [0.007, 0.22, 0.166], [0.26, 0.163, 0.132], [0.43, 0.31, 0.173], [0.58, 0.266, 0.165]], 10, 0.78)
  for (let i = 0; i < 3; i++) {
    const y = 0.025 + i * 0.093, r = 0.205 + i * 0.011
    chest.loft('stone', stone, [[y, r, 0.156], [y + 0.062, r + 0.028, 0.179], [y + 0.076, r + 0.027, 0.176]], 10, 0.68)
    chest.loft('metal', gilt, [[y + 0.068, r + 0.03, 0.182], [y + 0.08, r + 0.026, 0.179]], 10, 0.68)
  }
  chest.loft('stone', stone, [[0.27, 0.232, 0.181], [0.426, 0.365, 0.249], [0.548, 0.317, 0.196], [0.609, 0.206, 0.149]], 10, 0.75)
  chest.rod('metal', gilt, [0, 0.41, -0.184], [0, 0.41, -0.259], 0.142, 0.106, 12)
  chest.rod('stone', rock, [0, 0.41, -0.26], [0, 0.41, -0.274], 0.092, 0.092, 12)
  chest.ball('glow', jade, 0, 0.41, -0.282, 0.064, 0.076, 0.038, 12, 0)

  for (const d of [-1, 1]) {
    chest.rod('metal', gilt, [d * 0.112, 0.39, -0.236], [d * 0.291, 0.546, -0.117], 0.022, 0.022, 8)
    chest.rod('glow', jade, [d * 0.08, 0.413, -0.247], [d * 0.262, 0.55, -0.149], 0.010, 0.010, 6, 0)

    const leg = builder(group(hips, 'leg' + d, 0.171 * d))
    leg.loft('stone', rock, [[-0.49, 0.112, 0.104], [-0.391, 0.109, 0.121], [-0.183, 0.148, 0.153], [-0.02, 0.128, 0.127]], 10, 0.68)
    leg.loft('stone', stone, [[-0.336, 0.138, 0.141], [-0.093, 0.165, 0.172], [-0.047, 0.138, 0.155]], 10, 0.75)
    leg.finish()

    const shin = builder(group(hips.getObjectByName('leg' + d), 'shin' + d, 0, -0.446))
    shin.loft('stone', rock, [[-0.492, 0.14, 0.212, -0.056], [-0.413, 0.141, 0.201, -0.047], [-0.34, 0.104, 0.11], [0.01, 0.106, 0.111]], 10, 0.66)
    shin.loft('stone', stone, [[-0.371, 0.114, 0.132], [-0.108, 0.158, 0.172], [-0.084, 0.142, 0.156]], 10, 0.70)
    shin.loft('metal', gilt, [[-0.162, 0.151, 0.171], [-0.139, 0.159, 0.175]], 10, 0.70)
    shin.ball('stone', rock, 0, -0.022, -0.102, 0.122, 0.11, 0.103, 10)
    shin.finish()

    const arm = group(body, 'arm' + d, d * 0.371, 0.451)
    const plate = builder(arm)
    plate.rod('stone', rock, [0, 0.067, 0], [0, -0.343, 0], 0.112, 0.105, 10)
    plate.loft('stone', stone, [[-0.119, 0.163, 0.181], [0.02, 0.211, 0.211], [0.139, 0.179, 0.172], [0.223, 0.101, 0.106]], 10, 0.68)
    plate.loft('metal', gilt, [[-0.054, 0.191, 0.209], [-0.031, 0.202, 0.216]], 10, 0.68)
    plate.rod('stone', rock, [d * 0.05, 0.15, 0], [d * 0.169, 0.341, 0.011], 0.094, 0.019, 6)
    plate.finish()

    const bracer = builder(group(arm, 'fore' + d, 0, -0.343))
    bracer.loft('stone', rock, [[-0.374, 0.116, 0.141], [-0.178, 0.157, 0.186], [-0.084, 0.171, 0.194], [0.042, 0.091, 0.103]], 10, 0.65)
    bracer.loft('stone', stone, [[-0.298, 0.15, 0.166], [-0.092, 0.18, 0.209], [-0.03, 0.153, 0.174]], 10, 0.65)
    bracer.loft('metal', gilt, [[-0.328, 0.141, 0.162], [-0.289, 0.155, 0.171]], 10, 0.65)
    bracer.rod('glow', jade, [d * 0.08, -0.10, -0.17], [d * 0.06, -0.28, -0.15], 0.012, 0.012, 6, 0)
    for (let i = -1; i <= 1; i++) bracer.rod('stone', stone, [d * 0.036, -0.338, i * 0.094], [d * 0.008, -0.511, i * 0.084], 0.068, 0.056, 6)
    bracer.finish()
  }
  chest.finish()

  const head = group(body, 'head', 0, 0.689, -0.114)
  const helm = builder(head)
  helm.loft('stone', rock, [[-0.164, 0.082, 0.118, -0.031], [-0.034, 0.147, 0.16], [0.09, 0.138, 0.157], [0.171, 0.048, 0.051]], 10, 0.78)
  for (const d of [-1, 1]) {
    helm.rod('stone', stone, [d * 0.119, 0.059, -0.058], [d * 0.164, 0.245, 0.023], 0.066, 0.015, 8)
    helm.rod('metal', gilt, [d * 0.019, 0.012, -0.168], [d * 0.134, 0.073, -0.091], 0.016, 0.026, 8)
    helm.rod('glow', jade, [d * 0.022, -0.016, -0.165], [d * 0.101, 0.011, -0.138], 0.013, 0.017, 6, 0)
    helm.rod('stone', stone, [d * 0.103, -0.026, -0.109], [d * 0.041, -0.162, -0.134], 0.042, 0.034, 8)
  }
  helm.rod('metal', gilt, [0, 0.166, -0.065], [0, 0.026, -0.161], 0.024, 0.034, 8)
  helm.rod('stone', stone, [0, 0.024, -0.16], [0, -0.128, -0.178], 0.032, 0.01, 8)
  helm.finish()
}

// Fluid Articulated Animation Controller (Smooth weight shift, locomotion, cloak sway, combat)
function bind(root, type) {
  const bones = {}
  root.traverse(n => { if (n.name) bones[n.name] = n })
  const { hips, head, tail, body, cloak, grip } = bones
  const giant = type === 'guardian'
  const legs = [-1, 1].map(d => ({ d, leg: bones['leg' + d], shin: bones['shin' + d], arm: bones['arm' + d], fore: bones['fore' + d] }))
  const paws = tail && [0, 1, 2, 3].map(i => ({ leg: bones['leg' + i], shin: bones['shin' + i], diagonal: i === 0 || i === 3 ? 1 : -1 }))
  const base = hips.position.y
  let held, flame, lastTime, cords, phase = 0, smoothRun = 0, smoothGuard = 0, smoothAim = 0
  const up = new T.Vector3(0, 1, 0), pull = new T.Vector3(), v = new T.Vector3()

  root.userData.equip = (item, armor) => {
    if (!grip) return
    for (const s of ['plate', 'mail-1', 'mail1']) if (bones[s]) bones[s].visible = !!armor
    if (item === held) return
    held = item
    grip.clear()
    if (item) grip.add(prop(item))
    flame = grip.getObjectByName('flame')
    if (item === 'bow') {
      cords = [grip.getObjectByName('cord1'), grip.getObjectByName('cord-1')]
      for (const cord of cords) cord.scale.y = -cord.position.y
    }
  }

  root.userData.pose = (time, speed = 0, attack = 0, blocking = false, dodge = 0) => {
    const dt = max(0, min(0.1, time - (lastTime ?? time)))
    lastTime = time
    // Smooth velocity & stance transitions eliminate stiff snapping!
    const blend = dt > 0 ? 1 - Math.exp(-11 * dt) : 1
    smoothRun += (speed - smoothRun) * blend

    phase += dt * (giant ? 3.5 : 5.4 + smoothRun * 7.6)
    const breath = sin(time * 2.3)
    const idleSway = sin(time * 0.95) * (1 - min(1, smoothRun * 2))
    const stride = sin(phase), bounce = cos(phase * 2)
    const hit = type === 'player' ? 0.38 : 0.63
    const action = attack > 0 ? sin(PI * 0.5 * (attack < hit ? attack / hit : (1 - attack) / (1 - hit))) : 0

    if (tail) {
      hips.position.y = base + 0.006 * breath + smoothRun * (0.032 * bounce + 0.02) + 0.12 * action
      hips.rotation.x = 0.052 * stride * smoothRun - 0.24 * action
      head.rotation.x = -0.042 + 0.062 * breath + 0.055 * smoothRun * bounce + 0.22 * action
      head.rotation.y = 0.19 * sin(time * 1.15) * (1 - smoothRun)
      tail.rotation.y = 0.28 * sin(time * 3.8)
      tail.rotation.x = -0.18 * smoothRun + 0.09 * breath
      for (const { leg, shin, diagonal } of paws) {
        const lift = max(0, cos(phase) * diagonal)
        leg.rotation.x = smoothRun * (diagonal * 0.69 * stride + 0.38 * lift)
        shin.rotation.x = -smoothRun * (lift * 0.94 + 0.05)
      }
      return
    }

    const roll = sin(PI * dodge)
    const bow = held === 'bow', torch = held === 'torch', spear = held === 'spear'
    const wind = !bow && attack > 0 && attack < hit ? sin(PI * attack / hit) : 0
    const sweep = !bow && attack > hit ? sin(PI * (attack - hit) / (1 - hit)) : 0
    const targetGuard = !bow && blocking ? 1 : 0
    const targetAim = bow ? max(blocking ? 1 : 0, action) : 0
    smoothGuard += (targetGuard - smoothGuard) * blend
    smoothAim += (targetAim - smoothAim) * blend

    const guard = smoothGuard, aim = smoothAim
    const strideWeight = 1 - max(action, aim, guard)
    const run = smoothRun * (1 - roll)
    const walk = run * stride

    hips.position.y = base + 0.006 * breath + run * (0.046 * bounce - 0.042) - 0.30 * roll - 0.028 * wind
    hips.position.x = 0.010 * idleSway + 0.016 * stride * run
    hips.rotation.x = -2 * PI * dodge
    hips.rotation.y = -0.105 * walk + 0.28 * (sweep - wind) + 0.03 * idleSway
    hips.rotation.z = -0.022 * stride * run - 0.015 * idleSway

    body.rotation.x = -0.125 * run - 0.025 - 0.38 * roll - (bow ? 0 : 0.24) * action + 0.19 * wind + 0.020 * breath
    body.rotation.y = 0.255 * walk + 0.62 * (sweep - wind) + 0.44 * aim - 0.03 * idleSway
    body.rotation.z = 0.032 * stride * run + 0.018 * idleSway

    head.rotation.x = 0.068 * run + 0.018 * breath + 0.19 * roll - 0.07 * action
    head.rotation.y = -0.14 * walk + 0.095 * sin(time * 1.05) * (1 - run * 0.6) - 0.39 * (sweep - wind) - 0.42 * aim
    head.rotation.z = 0.022 * sin(time * 0.72) * (1 - run)

    if (cloak) {
      const windWave = sin(time * 2.4) * 0.045 + cos(time * 3.9) * 0.025
      cloak.rotation.x = -0.065 - 0.025 * breath - 0.34 * run - 0.075 * bounce * run - 0.11 * action - abs(windWave)
      cloak.rotation.z = windWave * 0.65 - 0.04 * stride * run
    }
    if (flame) flame.scale.y = 1 + 0.20 * sin(time * 18) + 0.11 * cos(time * 61)

    for (const { d, leg, shin, arm, fore } of legs) {
      const lift = max(0, cos(phase) * d)
      // Subtle contrapposto natural idle stance + fluid stride
      const idleFoot = (1 - min(1, run * 2)) * (d === 1 ? 0.045 : -0.035)
      leg.rotation.x = 0.045 + idleFoot + run * (0.72 * stride * d + 0.60 * lift) + 0.96 * roll + 0.24 * wind * d
      shin.rotation.x = -0.085 - max(0, idleFoot * 1.4) - run * (0.17 + 0.98 * lift) - 1.10 * roll
      leg.rotation.z = d * (giant ? 0.10 : 0.032)

      const right = d === 1
      const poised = right && (torch || spear)
      const swing = right && !bow && !torch

      arm.rotation.x = (poised ? 0.34 : -0.11) - walk * d * (poised ? 0.10 : 0.56) * strideWeight + 0.94 * roll
      arm.rotation.z = d * ((giant ? 0.28 : 0.115) + 0.022 * breath + 0.105 * run + 0.19 * guard)
      fore.rotation.x = (poised ? 0.80 : 0.28) + 0.50 * run * strideWeight + 0.028 * breath + 0.36 * roll
      arm.rotation.y = 0

      if (swing) {
        arm.rotation.x += 0.72 * guard + (spear ? -0.62 : 1.38) * wind + (spear ? 1.30 : 1.72) * action - 0.28 * sweep
        arm.rotation.z += (spear ? 0.18 : 0.58) * wind
        arm.rotation.y = 0.29 * sweep
        fore.rotation.x += 0.46 * guard + 0.76 * wind - (spear ? 0.72 : 0.16) * action
      } else if (!bow) {
        arm.rotation.x += 0.86 * guard + 0.34 * wind - 0.25 * action
        fore.rotation.x += 0.58 * guard
      }
      if (aim) {
        arm.rotation.x += (right ? 1.83 : 0.78) * aim
        fore.rotation.x += (right ? -0.34 : 1.91) * aim
        arm.rotation.y = right ? -0.29 * aim : -1.19 * aim
      }
      if (right && grip) {
        const angle = arm.rotation.x + fore.rotation.x
        grip.rotation.x = bow ? -angle : (torch ? -0.30 : spear ? -0.77 : guard ? -0.60 : -1.64) - angle + (spear ? -0.49 : 0.07) * action + 0.59 * wind
        grip.rotation.z = guard ? 0.91 : bow ? 0.08 : -0.06
      }
    }

    if (bow && cords) {
      pull.set(0, 0, 0.182)
      if (aim > 0.02) {
        bones.pull.getWorldPosition(v)
        grip.worldToLocal(v)
        const release = attack > hit ? min(1, (attack - hit) * 10) : 0
        pull.lerp(v, aim * (1 - release))
      }
      for (const cord of cords) {
        v.copy(pull).sub(cord.position)
        cord.scale.y = v.length()
        cord.quaternion.setFromUnitVectors(up, v.normalize())
      }
    }
  }

  root.userData.equip(({ guard: 'spear', hunter: 'bow', bandit: 'sword' })[type] ?? null, type === 'guard')
  root.userData.pose(0)
  return root
}

export function actor(type, look = {}) {
  const key = type === 'player' ? JSON.stringify(look) : type
  let entry = templates.get(type)
  if (entry?.key !== key) {
    const model = group(null, type)
    if (type === 'guardian') buildGuardian(model)
    else if (['deer', 'wolf', 'alpha'].includes(type)) buildAnimal(model, type)
    else buildHuman(model, type, look)
    entry = { key, model }
    templates.set(type, entry)
  }
  return bind(entry.model.clone(), type)
}
