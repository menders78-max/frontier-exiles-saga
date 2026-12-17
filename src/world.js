import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { pbrTextures, foliageTextures } from './textures.js'
import { skyCycle } from './sky.js'
import { landmarks } from './landmarks.js'

// Metres. The playable Frontier is the square [-135,135]². Beyond it a skirt
// of mountainous terrain hides the world edge. Negative Z points north.
export const places = [
  ['start', 'Wanderpfad', 0, 0], ['village', 'Grenzwacht', 28, -48],
  ['forest', 'Düsterhain', -55, -25], ['camp', 'Krähenlager', 65, 20],
  ['ruins', 'Tor der Alten', -35, -90], ['cave', 'Erzkluft', -90, 40],
  ['lake', 'Spiegelsee', 35, 45], ['meadow', 'Sonnenwiese', -20, 20]
].map(([id, name, x, z]) => ({ id, name, x, z }))

const { sin, cos, hypot, abs, max, min, floor, PI } = Math, tau = 2 * PI
const clamp = x => max(0, min(1, x))
const smooth = x => x * x * (3 - 2 * x)
const mix = (a, b, t) => a + (b - a) * t

function hash(i, j) {
  let n = Math.imul(i, 1234567) ^ Math.imul(j, 87654321)
  n = Math.imul(n ^ (n >>> 9), 0x7feb352d)
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296
}
function noise(x, z, period = 0) {
  const i = floor(x), j = floor(z), u = smooth(x - i), v = smooth(z - j)
  const i1 = period ? (i + 1) % period : i + 1, j1 = period ? (j + 1) % period : j + 1
  return mix(mix(hash(i, j), hash(i1, j), u), mix(hash(i, j1), hash(i1, j1), u), v)
}

export function lakeDistance(x, z) {
  return hypot(x - 35, (z - 45) * 1.32) - 22 + 2.2 * sin(x * 0.31) * cos(z * 0.24)
}

export function height(x, z) {
  const d = lakeDistance(x, z)
  if (d < -4) return -0.72
  const rim = max(abs(x), abs(z))
  const mountains = smooth(clamp((rim - 112) / 102))
  const ridge = 5.8 * smooth(clamp(1 - hypot(x, z) / 27))
  const slope = 2.2 + ridge + noise(x / 43, z / 43) * 7 + noise(x / 18, z / 18) * 1.6 + noise(x / 5, z / 5) * 0.28
  const flat = max(
    clamp((23 - hypot(x - 28, z + 48)) / 6), clamp((21 - hypot(x + 20, z - 20)) / 6),
    clamp((19 - hypot(x + 35, z + 90)) / 5), clamp((15 - hypot(x - 65, z - 20)) / 5),
    clamp((17 - hypot(x + 90, z - 40)) / 5))
  const level = mix(slope, z < -70 ? 7 : x > 10 ? 5.4 : 5, smooth(flat))
  const peaks = mountains * (6 + 55 * noise(x / 42 + 37, z / 42) + 15 * noise(x / 13, z / 13) + 7 * noise(x / 4, z / 4))
  return mix(-0.72, level, smooth(clamp((d + 4) / 17))) + peaks
}

const routes = [
  [0, 0, 3, -14], [3, -14, 22, -33], [22, -33, 28, -48],
  [3, -14, -13, -22], [-13, -22, -55, -25], [-13, -22, -31, -54], [-31, -54, -35, -90],
  [-55, -25, -73, 28], [-73, 28, -90, 40], [28, -48, 42, -12], [42, -12, 65, 20],
  [0, 0, -20, 20], [0, 0, 18, 31], [18, 31, -20, 20]
]
const clearings = [
  [5, -11], [-27, -9], [-46, -28], [-52, -13], [16, 29], [-81, 0], [53, -76],
  [-42, -32], [-73, 32], [-29, 52], [72, -66], [0, 78], [-88, 72], [56, 12], [94, -31], [-59, -24]
]

export function trail(x, z) {
  let nearest = 1e5
  x += sin(0.37 * z) * 0.55; z += sin(0.4 * x) * 0.45
  for (const [a, b, c, d] of routes) {
    const u = c - a, v = d - b, p = x - a, q = z - b, t = clamp((u * p + v * q) / (u * u + v * v))
    nearest = min(nearest, (p - u * t) ** 2 + (q - v * t) ** 2)
  }
  return Math.sqrt(nearest)
}

// Multi-layer PBR Splat-Blended Terrain with steep-slope granite auto-texturing,
// baked canopy/boulder AO, rain wetness/puddles, and atmospheric height mist!
function buildTerrain(scene, tex, shared) {
  const g = new T.PlaneGeometry(1, 1, 428, 428).rotateX(-PI / 2)
  const p = g.attributes.position, uv = g.attributes.uv
  const splat = new Float32Array(p.count * 4) // x:dirt, y:dryMeadow, z:rock/cave, w:snow/wetShore
  const ao = new Float32Array(p.count)
  const stretch = a => a + Math.sign(a) * max(0, abs(a) - 142) * 2.1

  for (let i = 0; i < p.count; i++) {
    const x = stretch(p.getX(i) * 428), z = stretch(p.getZ(i) * 428), y = height(x, z)
    p.setXYZ(i, x, y, z)
    uv.setXY(i, x / 5.5, z / 5.5)

    const l = lakeDistance(x, z)
    const rough = hash(x * 11 | 0, z * 11 | 0)
    const macro = noise(x / 24, z / 24)
    const dryM = clamp(noise(x / 10, z / 10) * 0.78 + noise(x / 2.6, z / 2.6) * 0.26 + rough * 0.16 - 0.25)
    const town = hypot(x - 28, z + 48), camp = hypot(x - 65, z - 20)
    const forestDark = clamp((38 - hypot(x + 55, z + 25)) / 24)

    let dirt = 0, rock = 0, snow = 0
    if (y < 16.5) {
      dirt = max(
        clamp(2.35 - trail(x, z) * 1.32 + rough * 0.7 - 0.45),
        clamp(2.8 - l),
        clamp((12.5 - town) * 0.24),
        clamp((8.0 - camp) * 0.28)
      )
      rock = clamp((y - 9.2) / 6.8 + rough * 0.2)
      const cave = clamp((10.5 - hypot(x + 90, z - 40)) * 0.34)
      rock = max(rock, cave)
    } else {
      rock = 1.0
      snow = clamp((y - 36 + noise(x / 14, z / 14) * 14 + rough * 6) / 15)
    }

    splat[i * 4] = dirt
    splat[i * 4 + 1] = dryM * dryM * (1 - forestDark * 0.55)
    splat[i * 4 + 2] = rock
    splat[i * 4 + 3] = snow
    // Base organic ground shade + dark forest floor + cavern darkness
    const caveShade = 1 - 0.62 * clamp((10 - hypot(x + 90, z - 40)) * 0.3)
    ao[i] = clamp((0.76 + macro * 0.34) * (1 - forestDark * 0.24) * caveShade, 0.22, 1.15)
  }

  g.setAttribute('aSplat', new T.BufferAttribute(splat, 4))
  g.setAttribute('aAo', new T.BufferAttribute(ao, 1))
  g.computeVertexNormals()

  const mat = new T.MeshStandardMaterial({
    map: tex.grass.map,
    normalMap: tex.grass.normalMap,
    normalScale: new T.Vector2(0.72, 0.72),
    roughness: 0.92,
    metalness: 0.02
  })

  mat.onBeforeCompile = shader => {
    shader.uniforms.tDirt = { value: tex.dirt.map }
    shader.uniforms.tDirtN = { value: tex.dirt.normalMap }
    shader.uniforms.tRock = { value: tex.rock.map }
    shader.uniforms.tRockN = { value: tex.rock.normalMap }
    shader.uniforms.uWetness = shared.uWetness
    shader.uniforms.uFogColor = shared.uFogColor
    shader.uniforms.uDay = shared.uDay

    shader.vertexShader = `
      attribute vec4 aSplat;
      attribute float aAo;
      varying vec4 vSplat;
      varying float vAo;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
    ` + shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
       vSplat = aSplat;
       vAo = aAo;
       vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;
       vWorldNorm = normalize(mat3(modelMatrix) * objectNormal);`
    )

    shader.fragmentShader = `
      uniform sampler2D tDirt, tDirtN, tRock, tRockN;
      uniform float uWetness, uDay;
      uniform vec3 uFogColor;
      varying vec4 vSplat;
      varying float vAo;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
    ` + shader.fragmentShader.replace(
      '#include <map_fragment>',
      `
       vec2 uvNear = vWorldPos.xz * 0.19;
       vec2 uvFar  = vWorldPos.xz * 0.043 + vec2(0.37, 0.71);

       // Dual-frequency grass blend eliminates repeating tile seams!
       vec3 grassA = texture2D(map, uvNear).rgb;
       vec3 grassB = texture2D(map, uvFar).rgb;
       vec3 grassCol = mix(grassA, grassB, 0.42) * vec3(0.95, 1.02, 0.88);

       // Golden-olive highland heather / dry meadow tint
       vec3 dryTint = vec3(0.54, 0.45, 0.24) * (0.65 + 0.6 * grassA.g);
       vec3 baseCol = mix(grassCol, dryTint, vSplat.y * 0.82);

       // Compacted earth & pebbles along paths, village square & shoreline
       vec3 dirtA = texture2D(tDirt, uvNear * 1.15).rgb;
       vec3 dirtB = texture2D(tDirt, uvFar * 1.1).rgb;
       vec3 dirtCol = mix(dirtA, dirtB, 0.40);
       baseCol = mix(baseCol, dirtCol, clamp(vSplat.x, 0.0, 1.0));

       // Automatic steep-slope granite cliff strata + highland rock
       float slopeRock = smoothstep(0.18, 0.44, 1.0 - clamp(vWorldNorm.y, 0.0, 1.0));
       float rockMask = clamp(max(vSplat.z, slopeRock), 0.0, 1.0);
       vec2 rockUv = (abs(vWorldNorm.x) > abs(vWorldNorm.z) ? vWorldPos.zy : vWorldPos.xy) * 0.14;
       vec3 rockA = texture2D(tRock, mix(uvNear * 0.85, rockUv, slopeRock)).rgb;
       vec3 rockB = texture2D(tRock, uvFar * 0.75).rgb;
       vec3 rockCol = mix(rockA, rockB, 0.45);
       baseCol = mix(baseCol, rockCol, rockMask);

       // Distant alpine snow on mountain summits (clings to flatter ledges, dark rock pokes through sheer faces!)
       float snowSlope = smoothstep(0.45, 0.80, vWorldNorm.y);
       float snowMask = clamp(vSplat.w * (0.35 + 0.65 * snowSlope), 0.0, 1.0);
       baseCol = mix(baseCol, vec3(0.84, 0.88, 0.93), snowMask);

       // Damp darkened shoreline pebbles right beside Spiegelsee
       float shoreWet = smoothstep(0.85, -0.15, vWorldPos.y);
       float wetTotal = clamp(max(uWetness * 0.78, shoreWet), 0.0, 1.0);
       baseCol *= mix(1.0, 0.66, wetTotal * (0.45 + 0.55 * max(vSplat.x, rockMask)));

       // Macro height & AO richness
       diffuseColor.rgb *= baseCol * vAo * 1.55;
      `
    ).replace(
      '#include <roughnessmap_fragment>',
      `#include <roughnessmap_fragment>
       float rShore = smoothstep(0.85, -0.15, vWorldPos.y);
       float rSlope = smoothstep(0.20, 0.46, 1.0 - clamp(vWorldNorm.y, 0.0, 1.0));
       float puddle = smoothstep(0.42, 0.72, sin(vWorldPos.x * 0.45) * cos(vWorldPos.z * 0.42) * 0.5 + 0.5);
       float wetR = clamp(max(uWetness * (0.55 + 0.45 * puddle * max(vSplat.x, rSlope)), rShore), 0.0, 1.0);
       roughnessFactor = mix(mix(0.92, 0.78, max(vSplat.z, rSlope)), 0.19, wetR);
      `
    ).replace(
      '#include <normal_fragment_maps>',
      `
       vec2 nUv = vWorldPos.xz * 0.19;
       vec3 nGrass = texture2D(normalMap, nUv).xyz * 2.0 - 1.0;
       vec3 nDirt  = texture2D(tDirtN, nUv * 1.15).xyz * 2.0 - 1.0;
       vec3 nRock  = texture2D(tRockN, nUv * 0.85).xyz * 2.0 - 1.0;
       float nSlope = smoothstep(0.18, 0.44, 1.0 - clamp(vWorldNorm.y, 0.0, 1.0));
       vec3 mapN = mix(mix(nGrass, nDirt, clamp(vSplat.x, 0.0, 1.0)), nRock, clamp(max(vSplat.z, nSlope), 0.0, 1.0));
       mapN.xy *= normalScale;
       normal = normalize(tbn * mapN);
      `
    ).replace(
      '#include <fog_fragment>',
      `#include <fog_fragment>
       // Soft low-lying valley mist clinging to lake & forest hollows
       float camD = length(vWorldPos - cameraPosition);
       float valley = exp(-max(0.0, vWorldPos.y - 1.8) * 0.24) * smoothstep(14.0, 78.0, camD);
       gl_FragColor.rgb = mix(gl_FragColor.rgb, uFogColor, clamp(valley * (0.28 + uWetness * 0.22), 0.0, 0.48));
      `
    )
  }

  const mesh = new T.Mesh(g, mat)
  mesh.receiveShadow = true
  scene.add(mesh)

  const aoAttr = g.attributes.aAo
  return (x, z, r, strength) => {
    for (let j = floor(z - r); j <= z + r; j++) {
      for (let i = floor(x - r); i <= x + r; i++) {
        if (i < -214 || i > 214 || j < -214 || j > 214) continue
        const idx = (j + 214) * 429 + (i + 214)
        const f = 1 - strength * 0.65 * clamp(1 - hypot(i - x, j - z) / r) ** 1.45
        ao[idx] *= f
      }
    }
    aoAttr.needsUpdate = true
  }
}

// Instanced batcher with per-node harvest visibility handles and LOD count scaling
function batches(scene) {
  const all = new Map(), dummy = new T.Object3D(), hidden = new T.Matrix4().makeScale(0, 0, 0)
  const add = (geo, mat, x, y, z, w, h, d, color, ry = 0, rx = 0, rz = 0, node) => {
    let types = all.get(geo)
    if (!types) all.set(geo, types = new Map())
    let batch = types.get(mat)
    if (!batch) types.set(mat, batch = { mat, geo, entries: [] })
    dummy.position.set(x, y, z); dummy.scale.set(w, h, d); dummy.rotation.set(rx, ry, rz, 'YXZ')
    dummy.updateMatrix()
    const entry = { matrix: dummy.matrix.clone(), color: new T.Color(color) }
    if (node) node.instances.push([batch, batch.entries.length, entry])
    batch.entries.push(entry)
  }
  const bakedMeshes = []
  const bake = () => {
    for (const types of all.values()) for (const batch of types.values()) {
      const { geo, mat, entries } = batch
      const mesh = new T.InstancedMesh(geo, mat, entries.length)
      entries.forEach(({ matrix, color }, i) => { mesh.setMatrixAt(i, matrix); mesh.setColorAt(i, color) })
      mesh.receiveShadow = !mat.userData.noReceiveShadow
      mesh.castShadow = !mat.userData.noShadow
      mesh.userData.fullCount = entries.length
      mesh.userData.scalable = !!mat.userData.scalable
      batch.mesh = mesh
      bakedMeshes.push(mesh)
      scene.add(mesh)
      batch.entries = null
    }
  }
  const handle = (x, y, z) => ({
    position: new T.Vector3(x, y, z), instances: [], shown: true,
    get visible() { return this.shown },
    set visible(v) {
      if (this.shown === v) return
      this.shown = v
      for (const [{ mesh }, i, entry] of this.instances) {
        mesh.setMatrixAt(i, v ? entry.matrix : hidden)
        mesh.instanceMatrix.needsUpdate = true
      }
    }
  })
  return { add, bake, handle, bakedMeshes }
}

// Builds a lush 3D multi-tiered conifer crown geometry (6 staggered drooping branch whorls)
// so trees look genuinely 3D, volumetric, and layered from every camera angle!
function buildConiferCrownGeo() {
  const parts = []
  const tiers = [
    { y: 0.34, r: 0.39, h: 0.24, fronds: 7, twist: 0.0 },
    { y: 0.46, r: 0.35, h: 0.23, fronds: 6, twist: 0.48 },
    { y: 0.58, r: 0.29, h: 0.22, fronds: 6, twist: 0.22 },
    { y: 0.70, r: 0.23, h: 0.20, fronds: 5, twist: 0.74 },
    { y: 0.81, r: 0.16, h: 0.18, fronds: 5, twist: 0.36 },
    { y: 0.91, r: 0.10, h: 0.15, fronds: 4, twist: 0.92 }
  ]
  for (const t of tiers) {
    for (let i = 0; i < t.fronds; i++) {
      const a = t.twist + i * tau / t.fronds
      // Sloped outward-drooping pine bough plane with subtle organic bow
      const plane = new T.PlaneGeometry(t.r * 1.15, t.r * 1.38, 1, 2)
      const pos = plane.attributes.position
      for (let k = 0; k < pos.count; k++) {
        const py = pos.getY(k)
        // Bow downward slightly at the outer tips for natural drooping spruce silhouette
        const droop = py < 0 ? -0.10 * t.r : 0
        pos.setZ(k, pos.getZ(k) + droop)
      }
      // Pivot at top of bough card, tilt outward by ~60 deg
      plane.translate(0, -t.r * 0.62, 0)
      plane.rotateX(-1.02)
      plane.rotateY(a)
      plane.translate(0, t.y, 0)
      parts.push(plane)
    }
  }
  // Vertical crowning spire at very top
  for (let i = 0; i < 2; i++) {
    const tip = new T.PlaneGeometry(0.18, 0.24)
    tip.rotateY(i * PI * 0.5)
    tip.translate(0, 0.94, 0)
    parts.push(tip)
  }
  const merged = mergeGeometries(parts, false)
  parts.forEach(p => p.dispose())
  return merged
}

// Builds a lush 3D deciduous oak canopy cluster (overlapping angled foliage cards)
function buildOakCrownGeo() {
  const parts = []
  const clusters = [
    [0, 0.78, 0, 0.58],
    [0.24, 0.66, 0.16, 0.44],
    [-0.25, 0.68, 0.14, 0.44],
    [0.14, 0.65, -0.24, 0.42],
    [-0.18, 0.72, -0.20, 0.42],
    [0, 0.90, 0, 0.40]
  ]
  for (const [cx, cy, cz, s] of clusters) {
    for (let k = 0; k < 3; k++) {
      const p = new T.PlaneGeometry(s * 1.25, s * 1.15)
      p.rotateX((k - 1) * 0.52)
      p.rotateY(k * 1.05 + cx * 4)
      p.translate(cx, cy, cz)
      parts.push(p)
    }
  }
  const merged = mergeGeometries(parts, false)
  parts.forEach(p => p.dispose())
  return merged
}

// Builds a 5-frond splayed 3D woodland fern rosette
function buildFernGeo() {
  const parts = []
  for (let i = 0; i < 5; i++) {
    const a = i * tau / 5 + 0.2
    const p = new T.PlaneGeometry(0.55, 1.0, 1, 2)
    const pos = p.attributes.position
    for (let k = 0; k < pos.count; k++) {
      const y = pos.getY(k)
      // Arch frond gracefully outward
      pos.setZ(k, -(y + 0.5) * (y + 0.5) * 0.24)
    }
    p.translate(0, 0.48, 0)
    p.rotateX(0.92 + (i % 2) * 0.18)
    p.rotateY(a)
    parts.push(p)
  }
  const merged = mergeGeometries(parts, false)
  parts.forEach(p => p.dispose())
  return merged
}

// Builds a curved 3-plane grass tuft so blades look volumetric from any angle
function buildGrassTuftGeo() {
  const parts = []
  for (let i = 0; i < 3; i++) {
    const a = i * PI / 3
    const p = new T.PlaneGeometry(1.0, 1.0, 1, 2)
    const pos = p.attributes.position
    for (let k = 0; k < pos.count; k++) {
      const y = pos.getY(k)
      if (y > 0.2) pos.setZ(k, 0.14)
    }
    p.translate(0, 0.48, 0)
    p.rotateY(a)
    parts.push(p)
  }
  const merged = mergeGeometries(parts, false)
  parts.forEach(p => p.dispose())
  return merged
}

// Flared natural conifer trunk geometry (wider buttress roots at base, organic taper to top)
function buildTrunkGeo() {
  const g = new T.CylinderGeometry(0.11, 0.52, 1.0, 8, 4)
  const pos = g.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i)
    const x = pos.getX(i), z = pos.getZ(i)
    if (y < -0.35) {
      const a = Math.atan2(z, x)
      const flare = 1.0 + 0.34 * Math.pow(Math.max(0, (-0.35 - y) / 0.15), 1.4) * (0.75 + 0.25 * sin(a * 4))
      pos.setX(i, x * flare); pos.setZ(i, z * flare)
    }
  }
  g.computeVertexNormals()
  return g
}

// Craggy organic displaced boulder geometry (avoids low-poly flat dodecahedron look!)
function buildBoulderGeo() {
  const g = new T.IcosahedronGeometry(1, 2)
  const pos = g.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i)
    const n = 0.80
      + 0.14 * sin(x * 3.7 + y * 2.3)
      + 0.11 * cos(z * 4.1 - x * 2.9)
      + 0.07 * sin(y * 6.3 + z * 5.1)
    pos.setXYZ(i, x * n, y * n * (y < 0 ? 0.72 : 0.96), z * n)
  }
  g.computeVertexNormals()
  return g
}

function seedRandom(seed) {
  return () => { seed = (Math.imul(1664525, seed) + 1013904223) >>> 0; return seed / 4294967296 }
}

export function createWorld(scene) {
  const rng = seedRandom(7715), rand = (a, b) => a + (b - a) * rng()
  const nodes = [], obstacles = []
  const tex = pbrTextures()
  const fol = foliageTextures()

  const shared = {
    uWetness: { value: 0 },
    uDay: { value: 1 },
    uStorm: { value: 0 },
    uElapsed: { value: 0 },
    uFogColor: { value: new T.Color(0x9eb0b8) },
    uSunDir: { value: new T.Vector3(0.5, 0.5, -0.6).normalize() },
    wind: { value: 0 }
  }

  const shadow = buildTerrain(scene, tex, shared)
  const { add, bake, handle, bakedMeshes } = batches(scene)

  // Full PBR Material Palette for World, Architecture, Ruins & Flora
  const mats = {
    bark: new T.MeshStandardMaterial({ map: tex.bark.map, normalMap: tex.bark.normalMap, normalScale: new T.Vector2(1.4, 1.4), roughnessMap: tex.bark.roughnessMap, roughness: 0.94, metalness: 0.02 }),
    timber: new T.MeshStandardMaterial({ map: tex.plank.map, normalMap: tex.plank.normalMap, normalScale: new T.Vector2(1.1, 1.1), roughnessMap: tex.plank.roughnessMap, roughness: 0.88, metalness: 0.02 }),
    plank: new T.MeshStandardMaterial({ map: tex.plank.map, normalMap: tex.plank.normalMap, normalScale: new T.Vector2(1.0, 1.0), roughnessMap: tex.plank.roughnessMap, roughness: 0.84, metalness: 0.02 }),
    masonry: new T.MeshStandardMaterial({ map: tex.masonry.map, normalMap: tex.masonry.normalMap, normalScale: new T.Vector2(1.5, 1.5), roughnessMap: tex.masonry.roughnessMap, roughness: 0.88, metalness: 0.04 }),
    roof: new T.MeshStandardMaterial({ map: tex.roof.map, normalMap: tex.roof.normalMap, normalScale: new T.Vector2(1.4, 1.4), roughnessMap: tex.roof.roughnessMap, roughness: 0.90, metalness: 0.02 }),
    ruin: new T.MeshStandardMaterial({ map: tex.ruinStone.map, normalMap: tex.ruinStone.normalMap, normalScale: new T.Vector2(1.6, 1.6), roughnessMap: tex.ruinStone.roughnessMap, roughness: 0.82, metalness: 0.08 }),
    rockMat: new T.MeshStandardMaterial({ map: tex.rock.map, normalMap: tex.rock.normalMap, normalScale: new T.Vector2(1.65, 1.65), roughnessMap: tex.rock.roughnessMap, roughness: 0.86, metalness: 0.05 }),
    metal: new T.MeshStandardMaterial({ map: tex.metal.map, normalMap: tex.metal.normalMap, normalScale: new T.Vector2(0.85, 0.85), roughnessMap: tex.metal.roughnessMap, roughness: 0.36, metalness: 0.82 }),
    cloth: new T.MeshStandardMaterial({ map: tex.cloth.map, normalMap: tex.cloth.normalMap, normalScale: new T.Vector2(0.9, 0.9), roughnessMap: tex.cloth.roughnessMap, roughness: 0.92, metalness: 0.0 }),
    vineMat: new T.MeshStandardMaterial({ map: tex.bark.map, normalMap: tex.bark.normalMap, normalScale: new T.Vector2(1.2, 1.2), roughness: 0.92, metalness: 0.0 }),
    // True HDR Emissive materials that trigger selective Bloom in PostFX!
    windowGlow: new T.MeshStandardMaterial({ color: 0xffc168, emissive: 0xff9b32, emissiveIntensity: 1.9, roughness: 0.25, metalness: 0.1 }),
    runeGlow: new T.MeshStandardMaterial({ color: 0x9cfcf4, emissive: 0x22ebd8, emissiveIntensity: 2.3, roughness: 0.18, metalness: 0.2 }),
    fireGlow: new T.MeshStandardMaterial({ color: 0xffd078, emissive: 0xff6d1c, emissiveIntensity: 2.4, roughness: 0.3 })
  }
  mats.windowGlow.userData.noShadow = true
  mats.runeGlow.userData.noShadow = true
  mats.fireGlow.userData.noShadow = true

  // Wind-swaying PBR Foliage Materials
  const addWindSway = (mat, amp = 0.055, freq = 1.0, grassMode = false) => {
    mat.onBeforeCompile = shader => {
      shader.uniforms.wind = shared.wind
      shader.uniforms.uStorm = shared.uStorm
      shader.vertexShader = 'uniform float wind, uStorm;\n' + shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         float wAmp = ${amp.toFixed(4)} * (1.0 + uStorm * 1.45);
         float wPhase = wind * ${freq.toFixed(2)} + instanceMatrix[3].x * 0.62 + instanceMatrix[3].z * 0.47;
         float bend = ${grassMode ? 'clamp(position.y, 0.0, 1.0)' : 'clamp(position.y * 0.65, 0.0, 1.0)'};
         transformed.x += wAmp * bend * sin(wPhase);
         transformed.z += wAmp * 0.55 * bend * cos(wPhase * 0.83);`
      )
      if (grassMode) {
        shader.vertexShader = shader.vertexShader.replace(
          '#include <normal_vertex>',
          `transformedNormal = normalize(mat3(viewMatrix) * vec3(0.0, 1.0, 0.0));
           #include <normal_vertex>`
        )
      }
    }
    return mat
  }

  const firMat = addWindSway(new T.MeshStandardMaterial({
    map: fol.pineBough, side: T.DoubleSide, alphaTest: 0.36, roughness: 0.86, metalness: 0.0
  }), 0.038, 0.85, false)

  const oakMat = addWindSway(new T.MeshStandardMaterial({
    map: fol.oakCanopy, side: T.DoubleSide, alphaTest: 0.42, roughness: 0.84, metalness: 0.0
  }), 0.048, 0.95, false)

  const fernMat = addWindSway(new T.MeshStandardMaterial({
    map: fol.fern, side: T.DoubleSide, alphaTest: 0.34, roughness: 0.78, metalness: 0.0
  }), 0.052, 1.15, true)
  fernMat.userData.noShadow = true
  fernMat.userData.scalable = true

  const fieldMat = addWindSway(new T.MeshStandardMaterial({
    map: fol.grass, side: T.DoubleSide, alphaTest: 0.28, roughness: 0.86, metalness: 0.0
  }), 0.085, 1.35, true)
  fieldMat.userData.noShadow = true
  fieldMat.userData.scalable = true

  const reedMat = addWindSway(new T.MeshStandardMaterial({
    map: fol.reed, side: T.DoubleSide, alphaTest: 0.32, roughness: 0.80, metalness: 0.0
  }), 0.095, 1.15, true)
  reedMat.userData.noShadow = true

  const berryMat = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25, metalness: 0.05 })

  // Shared Geometries
  const geos = {
    box: new T.BoxGeometry(),
    log: buildTrunkGeo(),
    cylinder: new T.CylinderGeometry(0.5, 0.5, 1, 10),
    rock: buildBoulderGeo(),
    gem: new T.OctahedronGeometry(1, 0),
    torus: new T.TorusGeometry(0.75, 0.12, 8, 20),
    coniferCrown: buildConiferCrownGeo(),
    oakCrown: buildOakCrownGeo(),
    fern: buildFernGeo(),
    grass: buildGrassTuftGeo(),
    reed: new T.PlaneGeometry(0.95, 1.15)
  }
  geos.reed.translate(0, 0.52, 0)

  landmarks({ add, mats, geos, rand, height, obstacles })

  function resource(type, x, z, quality = floor(rand(32, 99))) {
    const mesh = handle(x, height(x, z), z)
    nodes.push({ x, z, type, quality, mesh })
    return mesh
  }

  function pine(x, z, h, harvest) {
    const y = height(x, z), node = harvest ? resource('wood', x, z) : null
    const radius = 0.13 + h * 0.013, angle = rand(0, tau)
    const foliageTint = rng() < 0.33 ? 0x627a52 : rng() < 0.66 ? 0x526947 : 0x6a7c50
    if (node) node.tree = true
    if (max(abs(x), abs(z)) < 139) obstacles.push({ x, z, r: radius, mesh: node, high: h })
    // Tapered flared bark trunk
    add(geos.log, mats.bark, x, y + h * 0.44 - 0.15, z, radius * 2.1, h * 0.90 + 0.4, radius * 2.1, 0x8a7562, angle, 0, 0, node)
    // Lush 3D stacked conifer bough crown
    const crownSpread = h * rand(0.36, 0.45)
    add(geos.coniferCrown, firMat, x, y + h * 0.06, z, crownSpread, h * 0.96, crownSpread, foliageTint, angle, 0, 0, node)
  }

  // Gnarled Heartlands Deciduous Oak for ecological variety (also harvestable for wood when inside playable bounds)
  function oak(x, z, h, harvest) {
    const y = height(x, z), node = harvest ? resource('wood', x, z) : null
    const radius = 0.18 + h * 0.015, angle = rand(0, tau)
    const canopyTint = rng() < 0.35 ? 0x869458 : rng() < 0.7 ? 0x6c804c : 0x9c8952
    if (node) node.tree = true
    if (max(abs(x), abs(z)) < 139) obstacles.push({ x, z, r: radius, mesh: node, high: h })
    add(geos.log, mats.bark, x, y + h * 0.28 - 0.15, z, radius * 2.2, h * 0.62, radius * 2.2, 0x7a6856, angle, rand(-0.06, 0.06), rand(-0.06, 0.06), node)
    add(geos.oakCrown, oakMat, x, y + h * 0.04, z, h * 0.78, h * 0.94, h * 0.78, canopyTint, angle, 0, 0, node)
  }

  function ore(type, x, z, quality) {
    const y = height(x, z)
    const n = resource(type, x, z, quality)
    const r = type === 'stone' ? rand(0.45, 0.70) : rand(0.66, 0.92)
    obstacles.push({ x, z, r: r * 0.77, mesh: n })
    add(geos.rock, mats.rockMat, x, y + r * 0.26, z, r, r * 0.76, r * 0.90,
      type === 'stone' ? 0x8b867b : 0x4b4e52, rand(0, tau), 0.18, 0.25, n)
    // Secondary rocks / glinting metallic ore veins!
    for (let i = 0; i < 6; i++) {
      const a = rand(0, tau), d = rand(0.24, 0.76) * r, l = rand(0.24, 0.46) * r
      const isOre = type !== 'stone'
      add(isOre ? geos.gem : geos.rock, isOre ? mats.metal : mats.rockMat,
        x + d * sin(a), y + r * (isOre ? 0.62 : 0.18), z + d * cos(a),
        l * 0.72, l * (isOre ? 0.92 : 0.75), l * 0.68,
        type === 'stone' ? 0x9b9588 : type === 'copper' ? 0xd47d3b : 0x98a8b8, a, 0.45, 0.48, n)
    }
  }

  function plant(type, x, z) {
    const n = resource(type, x, z), y = height(x, z)
    if (type === 'berries') {
      // Lush leafy woodland berry bush with glossy red berries
      add(geos.oakCrown, oakMat, x, y - 0.12, z, 1.05, 0.95, 1.05, 0x476832, rand(0, tau), 0, 0, n)
      for (let i = 0; i < 10; i++) {
        const a = i * tau / 10 + rand(-0.2, 0.2), r = rand(0.18, 0.44)
        add(geos.rock, berryMat, x + sin(a) * r, y + rand(0.32, 0.66), z + cos(a) * r, 0.055, 0.055, 0.055, 0xc92820, a, 0, 0, n)
      }
    } else if (type === 'herb') {
      // Woodland medicinal herb rosette with pale lavender blossoms
      add(geos.fern, fernMat, x, y - 0.02, z, 0.85, 0.62, 0.85, 0x5c8c4c, rand(0, tau), 0, 0, n)
      for (let i = 0; i < 6; i++) {
        const a = i * tau / 6, r = rand(0.12, 0.30)
        add(geos.gem, mats.runeGlow, x + sin(a) * r, y + rand(0.26, 0.44), z + cos(a) * r, 0.045, 0.07, 0.045, 0xc39ee0, a, 0.2, 0.2, n)
      }
    } else {
      // Swaying wild flax / fiber stalks
      for (let i = 0; i < 2; i++) {
        add(geos.grass, fieldMat, x, y - 0.02, z, 0.92, 0.82, 0.92, 0xd4be70, i * 1.1 + rand(0, 0.4), 0, 0, n)
      }
    }
  }

  // Exact guaranteed starting-path resource nodes (required for survival flow & regression tests!)
  pine(-2.1, -3.3, 9, true); pine(6.6, -7.3, 11, true); pine(-5, -9, 12, true)
  pine(-3.3, 4.7, 8, true); pine(5, 1.5, 9.3, true)
  ore('stone', 1.8, -1.7, 66); ore('stone', -1.6, -6.9, 54); ore('stone', 4.4, -5.7, 81)
  plant('fiber', -1.5, -1.5); plant('fiber', 2.4, -4.3); plant('berries', -2, -4.8)
  plant('herb', 4.9, -8.5); plant('berries', -4.3, 2.1)
  ore('copper', -8, -10, 76); ore('iron', -8, -12, 81)
  for (let i = 0; i < 5; i++) ore(i % 2 ? 'iron' : 'copper', -87 - i * 1.6, 36 + abs(i - 2) * 0.38, 91 + i * 2)
  for (let i = 0; i < 38; i++) {
    const a = i * tau / 38
    resource('water', 35 + 20 * cos(a), 45 + 15 * sin(a))
  }
  resource('water', 35, 45)

  function wild(x, z) {
    return lakeDistance(x, z) > 4 && trail(x, z) > 2.4 && hypot(x, z) > 13 && hypot(x + 20, z - 20) > 14 &&
      hypot(x - 28, z + 48) > 18 && hypot(x + 35, z + 90) > 16 && hypot(x + 90, z - 40) > 14 &&
      hypot(x - 65, z - 20) > 11 && hypot(x + 55, z + 25) > 5.5
  }
  function occupied(x, z, r = 1.6) {
    return obstacles.some(o => (o.x - x) ** 2 + (o.z - z) ** 2 < (o.r + r) ** 2) ||
      clearings.some(([u, v]) => (x - u) ** 2 + (z - v) ** 2 < (r + 0.6) ** 2)
  }

  // Forests: predominantly tall dark conifers with ~14% gnarled Heartlands oaks in sunny valleys!
  for (let i = 0; i < 2350; i++) {
    const x = rand(-173, 173), z = rand(-173, 173)
    const forest = hypot(x + 55, z + 25) < 36
    const vista = z < -12 && z > -105 && x > z * 0.18 && x < -z * 0.86
    if (!vista && wild(x, z) && !occupied(x, z) && (forest || noise(x / 27, z / 27) > 0.46 || rng() < 0.1)) {
      const harvestable = max(abs(x), abs(z)) < 134
      if (!forest && rng() < 0.15 && max(abs(x), abs(z)) < 120) {
        oak(x, z, rand(6.2, 10.8), harvestable)
      } else {
        pine(x, z, rand(6.0, 15.8), harvestable)
      }
    }
  }
  // Dense ancient Düsterhain pine stand
  for (let i = 0; i < 110; i++) {
    const x = rand(-84, -29), z = rand(-51, 0)
    if (wild(x, z) && !occupied(x, z)) pine(x, z, rand(9.0, 19.5), true)
  }
  // Wild ores & forageable flora
  for (let i = 0; i < 360; i++) {
    const x = rand(-125, 125), z = rand(-125, 125)
    if (!wild(x, z) || occupied(x, z)) continue
    if (i % 2 === 0) ore(i % 4 ? 'stone' : i % 8 ? 'iron' : 'copper', x, z)
    else plant(['berries', 'fiber', 'herb'][i % 3], x, z)
  }
  // Craggy weathered mossy granite boulders
  for (let i = 0; i < 150; i++) {
    const x = rand(-140, 140), z = rand(-140, 140), r = rand(1.0, 3.8)
    if (!wild(x, z) || occupied(x, z, r)) continue
    add(geos.rock, mats.rockMat, x, height(x, z) - 0.30, z, r, r * 0.80, r * 0.94,
      rng() < 0.5 ? 0x6f6e64 : 0x5d6055, rand(0, tau), 0.32, 0.22)
    obstacles.push({ x, z, r: r * 0.88, high: r })
  }

  // Bake soft ground AO shadows beneath trees, boulders, buildings, and resources
  for (const { x, z, r, high } of obstacles) {
    shadow(x, z, 1.3 + r * 1.45, 0.78)
    if (high > 6) shadow(x, z, 5.2, 0.38)
  }
  for (const n of nodes) if (n.type !== 'water') shadow(n.x, n.z, 1.0, 0.42)

  // Lakeside natural river pebbles & delicate swaying cattail reeds (keeping clean lake vistas!)
  for (let i = 0; i < 380; i++) {
    const a = rand(0, tau), r = rand(19.5, 24.5), x = 35 + r * sin(a), z = 45 + r * 0.756 * cos(a), y = height(x, z)
    // Keep narrow beach landing near (15..20, 31..36) clear of tall reeds blocking sightlines
    const beachGap = hypot(x - 17, z - 34) < 5.5
    if (i % 3 === 0 && !beachGap && y > -0.35 && y < 0.42) {
      const h = rand(0.65, 1.15)
      const ry = rand(0, tau)
      add(geos.reed, reedMat, x, y - 0.05, z, h * 0.9, h, 1, 0x9aa36c, ry)
      add(geos.reed, reedMat, x, y - 0.05, z, h * 0.9, h, 1, 0x8f9a64, ry + 1.57)
    } else {
      const l = rand(0.10, 0.44)
      add(geos.rock, mats.rockMat, x, y - 0.03, z, l * 1.15, l * 0.58, l, 0x7c7464, a)
    }
  }

  // Woodland Ferns around Düsterhain forest, Tor der Alten ruins & shaded slopes!
  for (let i = 0; i < 1900; i++) {
    const x = rand(-126, 126), z = rand(-126, 126), y = height(x, z)
    if (y < 0.5 || trail(x, z) < 1.9 || hypot(x - 28, z + 48) < 17 || hypot(x + 90, z - 40) < 10) continue
    const inForest = hypot(x + 55, z + 25) < 42
    const nearRuins = hypot(x + 35, z + 90) < 26 && hypot(x + 35, z + 90) > 10.5
    if (inForest || nearRuins || (noise(x / 12, z / 12) > 0.62 && rng() < 0.25)) {
      const s = rand(0.58, 1.25)
      add(geos.fern, fernMat, x, y - 0.04, z, s, s * rand(0.65, 0.95), s,
        rng() < 0.5 ? 0x628040 : 0x527038, rand(0, tau))
    }
  }

  // Lush Wind-Swept Highland Grass Fields (3-plane volumetric tufts blended seamlessly into terrain!)
  for (let i = 0; i < 56000; i++) {
    const x = rand(-136, 136), z = rand(-136, 136), y = height(x, z)
    if (y < 0.35 || hypot(x - 28, z + 48) < 15.5 || hypot(x + 90, z - 40) < 9.5 || hypot(x + 35, z + 90) < 11.2) continue
    const t = trail(x, z)
    if (i % 22 === 0) {
      const r = rand(0.05, 0.17)
      add(geos.rock, mats.rockMat, x, y - 0.02, z, r, r * 0.50, r * 0.82, 0x8d8576, rand(0, tau))
    } else if (t > rand(0.95, 2.35) && rng() < 0.66 + noise(x / 5, z / 5) * 0.54) {
      const h = rand(0.28, 0.68)
      const c = rng() < 0.34 ? 0xd9c57e : rng() < 0.68 ? 0x9aa85e : 0x82964e
      add(geos.grass, fieldMat, x, y - 0.03, z, h * 2.15, h, h * 2.15, c, rand(0, tau))
    }
  }

  bake()
  const sky = skyCycle(scene, rng, shared, height)

  return {
    nodes,
    obstacles,
    skyState: sky.state,
    setDetail(detail) {
      const ratio = detail === 'Niedrig' ? 0.32 : detail === 'Mittel' ? 0.65 : 1.0
      for (const m of bakedMeshes) {
        if (m.userData.scalable) m.count = Math.floor(m.userData.fullCount * ratio)
      }
      sky.state.setDetail(detail)
    },
    update(dt, player, hour, weather, elapsed) {
      shared.wind.value = elapsed * 1.75
      // Gently pulse ancient cyan ruin glow
      mats.runeGlow.emissiveIntensity = 1.9 + 0.55 * sin(elapsed * 2.3)
      // Warm village cottage windows glow brighter at dusk/night!
      const dusk = clamp(1.15 - sky.state.day * 1.15)
      mats.windowGlow.emissiveIntensity = 0.7 + dusk * 1.85
      sky(dt, player, hour, weather, elapsed)
    }
  }
}
