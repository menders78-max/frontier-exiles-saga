// PBR medieval player-built structures & stations.
// Preserves exact footprints, dimensions, and snapping sockets from Frontier 0.1
// while upgrading surfaces to normal-mapped weathered oak, rough masonry, and forged iron.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { pbrTextures } from './textures.js'

const timber = 0x523422, oak = 0x9b6e47, ash = 0x6f482e, stone = 0x787368, iron = 0x3b3d40, brass = 0xb88e50

// Material group index per part: 0 = Wood/Plank, 1 = Stone Masonry, 2 = Forged Metal, 3 = Woven Cloth
function model(type) {
  const groups = [[], [], [], []]
  let seed = 1987
  const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296)

  function piece(g, x, y, z, c, rz = 0, rx = 0, ry = 0, matIdx = 0) {
    if (g.index) g = g.toNonIndexed()
    const tone = new T.Color(c).multiplyScalar(0.82 + rand() * 0.36)
    const { position: p, uv } = g.attributes
    const rgb = new Float32Array(p.count * 3)
    const offset = rand()
    g.computeBoundingBox()
    const size = g.boundingBox.getSize(new T.Vector3())
    for (let i = 0; i < p.count; i++) {
      const s = p.getX(i), t = p.getY(i), w = p.getZ(i)
      const u = size.y > size.x && size.y > size.z ? t : size.z > size.x ? w : s
      uv.setXY(i, u * 0.45, offset + (s + t + w - u) * 0.72)
      const shade = 1 + 0.11 * t / (size.y || 1) + rand() * 0.06
      rgb[i * 3] = tone.r * shade
      rgb[i * 3 + 1] = tone.g * shade
      rgb[i * 3 + 2] = tone.b * shade
    }
    g.setAttribute('color', new T.BufferAttribute(rgb, 3))
    g.rotateZ(rz).rotateX(rx).rotateY(ry).translate(x, y, z)
    groups[matIdx].push(g)
  }

  const matFor = c => (c === stone || c === 0x292321 || c === 0x39211c || c === 0x151414) ? 1
    : (c === iron || c === brass) ? 2
    : (c === 0xc5ac83 || c === 0x793731 || c === 0xe3b87c || c === 0xe4c999 || c === 0xc3ac78) ? 3
    : 0

  const box = (x, y, z, a, b, d, c, rz = 0, rx = 0, ry = 0) =>
    piece(new T.BoxGeometry(a, b, d), x, y, z, c, rz, rx, ry, matFor(c))
  const round = (x, y, z, r, h, c, top = r, rx = 0, rz = 0) =>
    piece(new T.CylinderGeometry(top, r, h, 10), x, y, z, c, rz, rx, 0, matFor(c))
  const gem = (x, y, z, a, b, d, c) =>
    piece(new T.IcosahedronGeometry(1, 1).scale(a, b, d), x, y, z, c, rand(), rand() * 0.2, 0, matFor(c))

  const ends = [-1, 1]
  if (type === 'foundation') {
    box(0, -0.8, 0, 3.8, 1.35, 3.8, stone)
    for (const s of ends) {
      for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) {
        const a = 1.6 - i * 0.64
        box(a, -0.315 - j * 0.355, s * 1.82, 0.629, 0.34, 0.33, stone, rand() * 0.025)
        box(s * 1.82, -0.315 - j * 0.355, a * 0.86, 0.33, 0.34, 0.54, stone, rand() * 0.025)
      }
      box(0, -0.13, s * 1.92, 4, 0.21, 0.16, timber)
      box(1.92 * s, -0.13, 0, 0.16, 0.21, 3.84, timber)
    }
    for (let i = 0; i < 16; i++) {
      const z = i * 0.25 - 1.875
      box(0, -0.065, z, 3.99, 0.13, 0.245, i % 2 ? oak : 0x8a5d3b)
      for (const s of ends) round(s * 1.82, 0.002, z, 0.017, 0.007, iron)
    }
  }
  if (['wall', 'window', 'frame'].includes(type)) {
    const door = type === 'frame', win = type === 'window'
    for (const s of ends) {
      const x = s * 1.89
      box(x, 1.4, 0, 0.22, 2.8, 0.26, timber)
      for (const y of [0.23, 2.5]) box(x, y, 0, 0.235, 0.12, 0.28, iron)
      if (door || win) box(s * 0.82, 1.35, 0, 0.16, 2.7, 0.22, timber)
      for (const face of ends) {
        box(s * 1.32, 1.98, face * 0.107, 1.46, 0.13, 0.074, timber, s * 0.89)
        for (const y of [0.23, 2.5]) round(x, y, face * 0.15, 0.029, 0.03, brass, 0.029, Math.PI / 2)
      }
    }
    for (let i = 0; i < 13; i++) {
      const y = 0.1 + i * 0.2
      if ((door && i < 11) || (win && i >= 5 && i < 10)) {
        for (const s of ends) box(s * 1.325, y, 0, 0.93, 0.191, 0.15, i % 2 ? ash : oak)
      } else box(0, y, 0, 3.62, 0.191, 0.15, i % 2 ? ash : oak)
    }
    box(0, 2.685, 0, 4, 0.21, 0.29, timber)
    if (door) box(0, 2.24, 0, 1.7, 0.16, 0.245, timber)
    if (win) {
      for (const y of [0.99, 2.03]) box(0, y, 0, 1.96, 0.122, 0.29, timber)
      for (let i = -1; i <= 1; i++) round(i * 0.37, 1.48, 0, 0.024, 1, iron)
    }
  }
  if (type === 'door') {
    for (let i = 0; i < 7; i++) box(0.104 + i * 0.208, 1.07, 0, 0.2, 2.11, 0.12, oak)
    for (const s of ends) {
      for (const y of [0.3, 1.83]) {
        box(0.73, y, s * 0.075, 1.45, 0.115, 0.04, iron)
        for (let i = 0; i < 5; i++) round(0.1 + i * 0.31, y, s * 0.101, 0.023, 0.02, brass, 0.023, Math.PI / 2)
      }
      box(0.73, 1.065, s * 0.075, 1.94, 0.124, 0.038, timber, -0.84)
      box(1.27, 1.1, s * 0.075, 0.14, 0.29, 0.042, iron)
      piece(new T.TorusGeometry(0.079, 0.014, 6, 14), 1.27, 1.07, s * 0.123, brass, 0, 0, 0, 2)
    }
  }
  if (type === 'roof') {
    for (const s of ends) {
      box(0, 3.38, s * 1.08, 4.27, 0.14, 2.55, timber, 0, s * 0.532)
      for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) {
        box(j * 0.435 - 1.957, 4.077 - i * 0.129 + rand() * 0.008, s * (0.17 + i * 0.22 + rand() * 0.036),
          0.43, 0.094, 0.36, i % 2 ? 0x524032 : 0x624833, 0, s * 0.46)
      }
      for (let i = 0; i < 8; i++) {
        const l = 2 - i * 0.245
        box(1.926 * s, 2.76 + i * 0.15, 0, 0.13, 0.14, l * 2, ash)
      }
      box(s * 1.96, 3.375, 0, 0.18, 1.3, 0.19, timber)
      for (const o of ends) {
        box(2.127 * s, 3.403, o * 1.105, 0.18, 0.19, 2.82, timber, 0, o * 0.532)
        box(1.861 * s, 1.415, o * 1.861, 0.177, 2.83, 0.177, timber)
        box(2.056 * s, 3.336, o * 0.289, 0.139, 0.109, 0.811, timber, 0, o * 0.783)
        round(2.156 * s, 3.334, o * 0.289, 0.031, 0.072, brass, 0.031, 0, Math.PI / 2)
      }
    }
    round(0, 4.09, 0, 0.156, 4.65, timber, 0.156, 0, Math.PI / 2)
    for (const s of ends) round(2.195 * s, 4.09, 0, 0.166, 0.13, iron, 0.166, 0, Math.PI / 2)
  }
  if (type === 'stairs') {
    for (let i = 0; i < 6; i++) {
      const z = 0.14 + i * 0.28, y = -0.119 - i * 0.165
      box(0, y, z, 1.82, 0.126, 0.31, oak)
      for (const s of ends) box(s * 0.742, (y - 1.46) / 2, z, 0.17, 1.46 + y, 0.246, timber)
    }
    for (const s of ends) box(s * 0.835, -0.535, 0.84, 0.105, 0.17, 1.94, ash, 0, 0.531)
  }
  if (type === 'bench') {
    for (const s of ends) for (const o of ends) box(0.704 * s, 0.419, o * 0.297, 0.115, 0.99, 0.117, timber)
    for (let i = -1; i <= 1; i++) box(0, 0.957, i * 0.307, 1.88, 0.113, 0.295, oak)
    box(0, 0.303, 0, 1.5, 0.072, 0.75, ash)
    for (let i = 0; i < 4; i++) round(0.132 * i - 0.555, 0.419, -0.097, 0.071, 0.51, oak, 0.071, Math.PI / 2)
    for (const s of ends) {
      box(0.705 * s, 1.21, -0.347, 0.09, 0.63, 0.1, timber)
      box(0.705 * s, 0.94, 0, 0.096, 0.217, 0.974, iron)
    }
    box(0, 1.44, -0.347, 1.705, 0.16, 0.097, ash)
    for (let i = -1; i <= 1; i++) {
      box(i * 0.19, 1.32, -0.25, 0.04, 0.32, 0.053, oak, i * 0.094)
      box(i * 0.19, 1.481, -0.25, 0.15, 0.071, 0.06, iron)
    }
    box(0.26, 1.038, 0.108, 0.54, 0.04, 0.419, 0xc3ac78, 0, 0, -0.139)
    box(-0.413, 1.098, 0.113, 0.21, 0.17, 0.276, iron)
    round(-0.421, 1.23, 0.113, 0.064, 0.272, iron, 0.064, Math.PI / 2)
  }
  if (type === 'chest') {
    box(0, 0.357, 0, 1.245, 0.72, 0.76, timber)
    for (let i = 0; i < 4; i++) box(0, 0.132 + i * 0.177, 0, 1.268, 0.163, 0.801, oak)
    box(0, 0.79, 0, 1.28, 0.157, 0.82, ash)
    for (const s of ends) {
      box(s * 0.46, 0.427, 0, 0.096, 0.905, 0.846, iron)
      box(0, 0.697, s * 0.417, 1.29, 0.076, 0.025, iron)
      for (const face of ends) {
        box(0, 0.678, face * 0.441, 0.157, 0.26, 0.034, brass)
        round(0, 0.654, face * 0.459, 0.027, 0.039, iron, 0.025, Math.PI / 2)
        for (let i = 0; i < 4; i++) round(0.46 * s, 0.118 + i * 0.21, face * 0.437, 0.019, 0.035, brass, 0.019, Math.PI / 2)
      }
    }
  }
  if (type === 'bed') {
    box(0, 0.19, 0, 1.09, 0.228, 2.126, ash)
    for (const s of ends) {
      box(s * 0.492, 0.25, 0, 0.12, 0.329, 2.18, timber)
      for (const o of ends) box(0.47 * s, 0.214, o * 1.046, 0.155, 0.535, 0.129, timber)
    }
    box(0, 0.387, 0, 0.926, 0.211, 2.02, 0xc5ac83)
    box(0, 0.509, 0.351, 1.02, 0.105, 1.34, 0x793731)
    for (const z of [-0.26, -0.193, 0.855]) box(0, 0.566, z, 1.031, 0.02, 0.036, 0xe3b87c)
    gem(0, 0.55, -0.713, 0.485, 0.127, 0.266, 0xe4c999)
  }
  if (type === 'fire') {
    round(0, 0.002, 0, 0.579, 0.117, 0x392d25)
    for (let i = 0; i < 11; i++) {
      const a = i / 11 * Math.PI * 2
      gem(Math.sin(a) * 0.568, 0.105, Math.cos(a) * 0.568, 0.209, 0.191, 0.191, stone)
    }
    for (let i = 0; i < 7; i++) {
      const a = i / 7 * Math.PI * 2
      piece(new T.CylinderGeometry(0.062, 0.072, 0.795, 8), Math.sin(a) * 0.207, 0.342, Math.cos(a) * 0.207, timber, 0, -0.539, a, 0)
    }
  }
  if (type === 'forge') {
    round(0, 0.33, 0, 0.811, 0.784, stone, 0.779)
    round(0, 0.187, 0, 0.835, 0.112, iron, 0.835)
    round(0, 0.72, 0, 0.821, 0.095, iron, 0.821)
    round(0, 0.79, 0, 0.616, 0.059, 0x292321)
    for (let j = 0; j < 4; j++) for (let i = 0; i < 10; i++) {
      const a = 1.333 + i * 0.406
      box(Math.sin(a) * 0.626, 0.853 + 0.216 * j, Math.cos(a) * 0.626, 0.253, 0.205, 0.251, stone, 0, 0, a)
    }
    round(0, 1.775, 0, 0.81, 0.439, stone, 0.37)
    round(0, 2.119, 0, 0.377, 0.383, stone, 0.323)
    round(0, 2.32, 0, 0.416, 0.106, iron)
    round(0, 2.374, 0, 0.313, 0.006, 0x151414)
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2
      gem(Math.sin(a) * 0.37, 0.81, Math.cos(a) * 0.37, 0.125, 0.095, 0.123, 0x39211c)
    }
    box(0.25, 0.866, 0.713, 0.62, 0.129, 0.215, iron)
  }

  // Merge each populated material group and combine into one multi-group BufferGeometry!
  const subGeos = []
  const groupIndices = []
  for (let m = 0; m < groups.length; m++) {
    if (groups[m].length) {
      subGeos.push(mergeGeometries(groups[m], false))
      groupIndices.push(m)
    }
  }
  const combined = mergeGeometries(subGeos, true)
  combined.groups.forEach((gr, i) => { gr.materialIndex = groupIndices[i] })
  subGeos.forEach(sg => sg.dispose())
  return combined
}

export function kits() {
  const tex = pbrTextures()
  const materials = [
    new T.MeshStandardMaterial({ map: tex.plank.map, normalMap: tex.plank.normalMap, normalScale: new T.Vector2(1.1, 1.1), roughnessMap: tex.plank.roughnessMap, roughness: 0.85, metalness: 0.02, vertexColors: true }),
    new T.MeshStandardMaterial({ map: tex.masonry.map, normalMap: tex.masonry.normalMap, normalScale: new T.Vector2(1.5, 1.5), roughnessMap: tex.masonry.roughnessMap, roughness: 0.88, metalness: 0.04, vertexColors: true }),
    new T.MeshStandardMaterial({ map: tex.metal.map, normalMap: tex.metal.normalMap, normalScale: new T.Vector2(0.8, 0.8), roughnessMap: tex.metal.roughnessMap, roughness: 0.35, metalness: 0.82, vertexColors: true }),
    new T.MeshStandardMaterial({ map: tex.cloth.map, normalMap: tex.cloth.normalMap, normalScale: new T.Vector2(0.9, 0.9), roughnessMap: tex.cloth.roughnessMap, roughness: 0.92, metalness: 0.0, vertexColors: true })
  ]
  const faded = materials.map(m => {
    const c = m.clone()
    Object.assign(c, { transparent: true, opacity: 0.12, depthWrite: false })
    return c
  })
  const ghost = [0xd9593e, 0x72dfc0].map(color => new T.MeshBasicMaterial({ color, transparent: true, opacity: 0.45, depthWrite: false }))
  const geometries = new Map()
  const embers = new T.ConeGeometry(1, 2, 7)
  const flame = [0xff6a18, 0xffca42].map(color => new T.MeshStandardMaterial({
    color, emissive: color, emissiveIntensity: 2.6, transparent: true, opacity: 0.72,
    blending: T.AdditiveBlending, depthWrite: false
  }))

  function make(type, preview = false) {
    if (!geometries.has(type)) geometries.set(type, model(type))
    const mesh = new T.Mesh(geometries.get(type), preview ? ghost[1] : materials)
    mesh.castShadow = mesh.receiveShadow = !preview
    if (!preview && (type === 'fire' || type === 'forge')) {
      for (let i = 0; i < 11; i++) {
        const ember = new T.Mesh(embers, flame[i % 2])
        const r = i === 10 ? 0 : 0.18
        ember.position.set(Math.sin(2.513 * i) * r, type === 'fire' ? 0.316 : 1.027, Math.cos(2.513 * i) * r)
        ember.scale.set(0.159, 0.3, 0.147)
        mesh.add(ember)
      }
    }
    return mesh
  }
  return { material: materials, faded, ghost, make }
}
