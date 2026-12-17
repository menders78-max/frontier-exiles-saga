// Static medieval architecture, overgrown ancient-tech ruins, outlaw camp, and
// sealed mineral cavern submitted to the world's PBR instanced batcher.
// Preserves all collision footprints and walkable pathways from Frontier 0.1.

export function landmarks({
  add, mats, geos, rand, height, obstacles
}) {
  const { sin, cos, PI } = Math, tau = 2 * PI
  const {
    timber, plank, masonry, roof, ruin, metal, cloth, rockMat, windowGlow, runeGlow, vineMat, fireGlow
  } = mats
  const { box, log, rock, gem, cylinder, torus } = geos

  const cTimber = 0x4d3524
  const cDarkTimber = 0x3b281c
  const cPlank = 0x8a6848
  const cStone = 0x7c786e
  const cDarkStone = 0x5c5952
  const cRoof = 0x4a382c
  const cRoofMoss = 0x484732
  const cRuinDark = 0x4b4e4c
  const cRuinLight = 0x62655f
  const cBronze = 0x9b7a48
  const cIron = 0x383b3e
  const cCyan = 0x2ef0dc
  const cAmber = 0xffae45
  const cMossVine = 0x364d29

  const block = (x, z, r, high = 5) => obstacles.push({ x, z, r, high })

  function frame(x, z, rot = 0, y = height(x, z)) {
    const c = cos(rot), s = sin(rot)
    function part(u, h, v, w, b, d, color, rx = 0, rz = 0, geo = box, mat = plank) {
      add(geo, mat, x + u * c + v * s, y + h, z - u * s + v * c, w, b, d, color, rot, rx, rz)
    }
    part.block = (u, v, r, high) => block(x + u * c + v * s, z - u * s + v * c, r, high)
    return part
  }

  function banner(o, x, y, z, color) {
    o(x, y, z, 0.09, 4.1, 0.09, cDarkTimber, 0, 0, cylinder, timber)
    o(x, y + 1.88, z, 1.48, 0.09, 0.09, cDarkTimber, 0, 0, box, timber)
    for (const s of [-1, 1]) o(x + s * 0.74, y + 1.88, z, 0.14, 0.14, 0.14, cBronze, 0, 0, gem, metal)
    o(x, y + 0.92, z, 1.18, 1.82, 0.05, color, 0, 0, box, cloth)
    // Gold woven border & diamond sigil
    o(x, y + 0.04, z + 0.03, 1.18, 0.08, 0.02, 0xc7a462, 0, 0, box, cloth)
    o(x, y + 0.95, z + 0.04, 0.50, 0.50, 0.03, 0xd4b26e, 0, 0.785, box, cloth)
    o(x, y + 0.95, z + 0.06, 0.27, 0.27, 0.03, color, 0, 0.785, box, cloth)
  }

  function lantern(o, x, y, z) {
    o(x, y + 0.34, z, 0.05, 0.42, 0.05, cIron, 0, 0, box, metal)
    o(x, y + 0.16, z, 0.30, 0.06, 0.30, cIron, 0, 0, box, metal)
    o(x, y - 0.18, z, 0.26, 0.06, 0.26, cIron, 0, 0, box, metal)
    o(x, y - 0.01, z, 0.19, 0.28, 0.19, cAmber, 0, 0, box, windowGlow)
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      o(x + sx * 0.11, y - 0.01, z + sz * 0.11, 0.025, 0.30, 0.025, cIron, 0, 0, box, metal)
    }
  }

  function barrel(o, x, y, z) {
    o(x, y + 0.42, z, 0.56, 0.84, 0.56, 0x6f4d32, 0, 0, cylinder, timber)
    for (const hy of [0.22, 0.62]) o(x, y + hy, z, 0.59, 0.06, 0.59, cIron, 0, 0, cylinder, metal)
  }

  // Authentic Medieval Timber-Framed Cottage with Masonry Plinth, Shingle/Moss Roof,
  // Glowing Leaded Windows, Stone Chimney & Entrance Details
  function house(x, z, rot, walls) {
    const o = frame(x, z, rot)
    for (const a of [-1, 1]) for (const b of [-1, 1]) o.block(a * 1.35, b * 1.4, 1.72)

    // Rough-hewn masonry stone foundation plinth & corner quoins
    o(0, 0.18, 0, 5.88, 1.05, 6.24, cStone, 0, 0, box, masonry)
    for (const a of [-1, 1]) for (const b of [-1, 1]) {
      o(a * 2.86, 0.32, b * 3.04, 0.46, 0.92, 0.46, cDarkStone, 0, 0, box, masonry)
    }

    // Timber-and-plaster / plank core walls
    o(0, 1.85, 0, 5.52, 2.52, 5.94, walls, 0, 0, box, plank)

    for (const k of [-1, 1]) {
      // Recessed overlapping horizontal weathered planks
      for (let j = 0; j < 8; j++) {
        o(0, 0.78 + j * 0.31, 3.01 * k, 5.62, 0.27, 0.11, j % 2 ? walls : 0x7c5e42, 0, 0, box, plank)
        o(2.77 * k, 0.78 + j * 0.31, 0, 0.11, 0.27, 5.98, j % 2 ? walls : 0x7c5e42, 0, 0, box, plank)
      }
      // Corner heavy oak posts, diagonal half-timber braces & glowing leaded windows
      for (const a of [-1, 1]) {
        o(2.74 * a, 1.86, 3.00 * k, 0.28, 3.10, 0.28, cDarkTimber, 0, 0, box, timber)
        o(2.74 * a, 1.86, 1.05 * k, 0.20, 2.65, 0.20, cDarkTimber, 0, 0, box, timber)
        // Window frame, sill, glowing warm glass, iron mullions, and wooden shutters
        o(1.72 * a, 1.94, 3.10 * k, 1.12, 1.44, 0.16, cTimber, 0, 0, box, timber)
        o(1.72 * a, 1.24, 3.18 * k, 1.26, 0.11, 0.24, cStone, 0, 0, box, masonry)
        o(1.72 * a, 1.94, 3.17 * k, 0.78, 1.08, 0.04, cAmber, 0, 0, box, windowGlow)
        o(1.72 * a, 1.94, 3.21 * k, 0.07, 1.10, 0.05, cIron, 0, 0, box, metal)
        o(1.72 * a, 1.94, 3.21 * k, 0.80, 0.07, 0.05, cIron, 0, 0, box, metal)
        o(1.72 * a, 2.24, 3.21 * k, 0.80, 0.04, 0.04, cIron, 0, 0, box, metal)
        // Open rustic wooden shutter beside outer edge
        o((1.72 + 0.66 * a) * a, 1.94, 3.16 * k, 0.34, 1.12, 0.06, cTimber, 0, 0, box, plank)
      }
      // Stepped gable wall infill & medieval exposed trusswork
      for (let i = 0; i < 9; i++) {
        o(0, 3.16 + i * 0.30, 2.98 * k, 5.56 - i * 0.59, 0.31, 0.18, cPlank, 0, 0, box, plank)
      }
      o(0, 3.08, k * 3.12, 5.96, 0.27, 0.26, cDarkTimber, 0, 0, box, timber)
      o(0, 4.38, k * 3.16, 0.23, 2.78, 0.20, cDarkTimber, 0, 0, box, timber)
      for (const s of [-1, 1]) {
        o(s * 1.15, 3.68, k * 3.17, 1.66, 0.16, 0.16, cDarkTimber, 0, -s * 0.70, box, timber)
        o(s * 0.68, 2.62, k * 3.22, 1.48, 0.18, 0.18, cDarkTimber, 0, -s * 0.30, box, timber)
        // Protruding carved corbel beam ends
        o(s * 2.74, 3.06, k * 3.28, 0.22, 0.22, 0.52, cDarkTimber, 0, 0, box, timber)
      }
      // Diamond gable medallion
      o(0, 4.42, k * 3.23, 0.88, 0.88, 0.14, cDarkTimber, 0, PI / 4, box, timber)
      o(0, 4.42, k * 3.30, 0.52, 0.52, 0.15, cStone, 0, PI / 4, box, masonry)

      // Steep pitched medieval shingled/mossy roof with generous overhanging eaves
      o(1.66 * k, 4.18, 0, 4.74, 0.28, 7.64, cRoof, 0, -k * 0.753, box, roof)
      for (let i = 0; i < 15; i++) {
        const col = i % 4 === 0 ? cRoofMoss : i % 2 ? cRoof : 0x553f2f
        o(1.68 * k, 4.34, -3.55 + i * 0.507, 4.82, 0.16, 0.48, col, 0, -k * 0.753, box, roof)
      }
      // Heavy bargeboards & crossed Nordic ridge finials
      for (const j of [-1, 1]) {
        o(1.66 * k, 4.36, 3.78 * j, 5.12, 0.30, 0.18, cDarkTimber, 0, -k * 0.753, box, timber)
        o(0.28 * k, 6.18, 3.84 * j, 0.92, 0.14, 0.12, cDarkTimber, 0, -k * 0.75, box, timber)
      }
    }

    // Heavy ridge pole
    o(0, 5.96, 0, 0.34, 0.34, 8.55, cDarkTimber, 0, 0, box, timber)

    // Recessed entrance doorway with stone step, iron bands, brass handle & hanging porch lantern
    o(0, 1.28, 3.12, 1.44, 2.44, 0.28, cDarkTimber, 0, 0, box, timber)
    o(0, 1.22, 3.25, 1.08, 2.26, 0.08, cPlank, 0, 0, box, plank)
    o(0, 0.12, 3.44, 1.84, 0.28, 0.62, cStone, 0, 0, box, masonry)
    o(0.35, 1.24, 3.34, 0.08, 0.08, 0.08, cBronze, 0, 0, gem, metal)
    for (const dy of [0.52, 1.86]) o(0, dy, 3.31, 1.12, 0.11, 0.06, cIron, 0, 0, box, metal)
    // Doorway awning canopy + warm glowing lantern beside door
    o(0, 2.66, 3.48, 1.72, 0.12, 0.78, cRoof, 0.28, 0, box, roof)
    lantern(o, 0.94, 2.15, 3.42)

    // Fieldstone chimney with hearth cap
    for (let i = 0; i < 4; i++) {
      o(-1.6, 4.65 + i * 0.48, -1.62, 0.98 - i * 0.03, 0.50, 0.88 - i * 0.03, i % 2 ? cStone : cDarkStone, 0, 0, box, masonry)
    }
    o(-1.6, 6.38, -1.62, 1.12, 0.22, 1.02, cDarkStone, 0, 0, box, masonry)

    // Cozy exterior barrels/firewood tucked tightly against side wall (inside house collider footprint)
    barrel(o, -2.1, 0.05, 3.34)
  }

  house(16, -49, PI / 2, 0x8d6947)
  house(40, -48, -PI / 2, 0x8f7153)
  house(22, -60, 0, 0x947050)
  house(33, -60, 0, 0x9e815e)
  house(41, -37, -2.27, 0x89684c)

  // Village central forge/hearth brazier monument (small decorative ring on north side of square)
  // Kept out of center walking path so NPCs & player flow freely
  const railSpots = [
    [19, -37, 0], [37, -37, 0], [16, -56, PI / 2], [40, -56, PI / 2]
  ]
  for (const [fx, fz, frot] of railSpots) {
    const f = frame(fx, fz, frot)
    for (const sx of [-1.8, 0, 1.8]) f(sx, 0.55, 0, 0.14, 1.18, 0.14, cDarkTimber, 0, 0, box, timber)
    for (const ry of [0.42, 0.86]) f(0, ry, 0, 3.85, 0.10, 0.08, cTimber, 0, 0, box, timber)
  }

  // Cobblestone village square & ancient inlaid ritual plaza
  const stoneCols = [0x7e7667, 0x797468, 0x69655c, 0x887f6e, 0x706c62]
  function paving(x, z, radius, ruinStyle) {
    for (let i = 0; i < radius; i++) {
      const r = 0.42 + i * 0.82, count = Math.round(tau * r / 0.84)
      for (let j = 0; j < count; j++) {
        const a = tau * (j + 0.5 * (i % 2)) / count
        const seed = (i * 41 + j * 97 + i * j * 79) % 173
        if (seed > (ruinStyle ? 164 : 107) && i > 2) continue
        const o = frame(x + sin(a) * r, z + cos(a) * r, a)
        o(0, -0.072 + (seed % 5) * 0.006, 0, tau * (r - 0.26) / count, 0.20, 0.77,
          ruinStyle ? (seed % 2 ? cRuinDark : cRuinLight) : stoneCols[seed % 5],
          0, 0, box, ruinStyle ? ruin : masonry)
        if (ruinStyle && [2, 5, 9].includes(i)) {
          // Bronze conduit inlay ring + glowing ancient-tech cyan rune nodes!
          o(0, 0.036, 0, tau * r / count, 0.024, 0.11, cBronze, 0, 0, box, metal)
          if (!(j % 3)) o(0, 0.052, 0, 0.24, 0.028, 0.24, cCyan, 0, 0.785, box, runeGlow)
        }
      }
    }
  }
  paving(28, -48, 8, false)
  paving(-35, -90, 12, true)

  // Two monumental stone & timber gateposts guarding Grenzwacht's southern approach
  for (const side of [-1, 1]) {
    const gate = frame(28 + side * 7.5, -37)
    gate.block(0, 0, 1.13)
    for (let i = 0; i < 11; i++) {
      gate(0, i * 0.45, 0, 2.08 - (i === 0 ? -0.22 : 0), 0.44, 2.08 - (i === 0 ? -0.22 : 0),
        i % 2 ? cStone : cDarkStone, 0, 0, box, masonry)
    }
    gate(0, 4.90, 0, 2.38, 0.32, 2.38, cDarkTimber, 0, 0, box, timber)
    for (let i = 0; i < 5; i++) gate(-1 + i * 0.5, 5.18, 0, 0.48, 0.30, 2.1, cPlank, 0, 0, box, plank)
    for (const i of [-1, 1]) gate(i * 0.80, 5.96, 0, 2.24, 0.22, 3.16, cRoof, 0, -i * 0.7, box, roof)
    gate(0, 6.72, 0, 0.22, 0.22, 3.36, cDarkTimber, 0, 0, box, timber)
    banner(gate, 0, 2.0, 1.08, 0x2a3b52)
    // Iron bracket & warm glowing lantern facing the gateway path
    gate(-side * 1.22, 3.55, 0, 0.56, 0.08, 0.08, cIron, 0, 0, box, metal)
    lantern(gate, -side * 1.42, 3.22, 0)
  }

  // Market stalls facing the village square
  for (const k of [-1, 1]) {
    const o = frame(28 + 9.35 * k, -42.5, -k * PI / 2)
    for (const a of [-1, 1]) for (const b of [-1, 1]) {
      o(a * 1.71, 1.27, b * 0.96, 0.13, 2.62, 0.13, cDarkTimber, 0, 0, box, timber)
    }
    // Striped woven cloth awning
    for (let j = 0; j < 8; j++) {
      o(-1.77 + j * 0.5, 2.60, 0, 0.50, 0.09, 2.66, j % 2 ? 0xb49c74 : 0x7e3726, 0.17, 0, box, cloth)
    }
    o(0, 0.99, 0.47, 3.68, 0.21, 1.02, cPlank, 0, 0, box, plank)
    for (let i = -1; i <= 1; i++) {
      o.block(i * 1.21, 0.43, 0.64, 1.3)
      o(i * 1.21, 0.41, 0.42, 1.05, 0.91, 0.93, cTimber, 0, 0, box, timber)
      o(i * 1.21, 1.19, 0.47, 0.86, 0.27, 0.74, cPlank, 0, 0, box, plank)
      for (let j = 0; j < 8; j++) {
        o(i * 1.21 + rand(-0.34, 0.34), 1.37, rand(0.24, 0.74), 0.13, 0.14, 0.12,
          k === 1 ? 0x8b98a6 : i ? 0x993420 : 0xb29848, 0.13, 0.32, rock, k === 1 ? metal : rockMat)
      }
    }
  }

  // Krähenlager outlaw tents, stakes, crimson pennants & campfire ring
  for (const [x, z, r] of [[58, 22, 1.91], [69, 27, -2.82], [72, 16, -1.15], [61, 12, 0.46]]) {
    const o = frame(x, z, r)
    for (const s of [-1, 1]) {
      o(s * 0.82, 1.12, 0, 3.06, 0.08, 4.38, 0x6f5540, 0, -s * 0.95, box, cloth)
      o(0, 1.24, s * 2.0, 0.16, 2.76, 0.16, cDarkTimber, 0, 0, cylinder, timber)
      o.block(0, s * 0.97, 1.52, 2.7)
    }
    o(0, 2.36, 0, 0.14, 0.14, 4.92, cDarkTimber, 0, 0, box, timber)
    o(0, 1.0, -1.9, 1.84, 1.63, 0.14, 0x583c2d, 0, 0, box, cloth)
    banner(o, 2.0, 1.85, 1.6, 0x7a261b)
    barrel(o, -1.65, 0.0, 1.45)
  }
  // Bandit camp central smoldering fire pit (no collision obstruction)
  {
    const campFire = frame(65, 20, 0)
    for (let i = 0; i < 9; i++) {
      const a = i * tau / 9
      campFire(sin(a) * 0.72, 0.12, cos(a) * 0.72, 0.24, 0.20, 0.24, cDarkStone, rand(0, 1), rand(0, 1), rock, rockMat)
    }
    campFire(0, 0.24, 0, 0.34, 0.42, 0.34, 0xff7828, 0, 0, gem, fireGlow)
  }

  // Helper: gnarled creeping mossy root/vine wrapping ancient ruins (01_Central_Ruins & 04_Forgotten_Forests look!)
  function addOvergrowth(o, px, py, pz, heightSpan, radius, seed) {
    const steps = Math.max(4, Math.floor(heightSpan * 1.4))
    for (let k = 0; k < steps; k++) {
      const t = k / steps
      const a = seed + t * 3.8
      const rx = px + sin(a) * radius
      const rz = pz + cos(a) * radius
      const ry = py + t * heightSpan
      const thick = (0.16 - t * 0.08)
      o(rx, ry, rz, thick, 0.72, thick, k % 2 ? cMossVine : 0x423526, 0.35 * cos(a), 0.35 * sin(a), log, vineMat)
    }
  }

  // Tor der Alten: Monumental ring of weathered carved dark-basalt tech pillars,
  // tarnished bronze rings, glowing cyan conduits, broken lintels, and creeping mossy vines!
  for (let i = 0; i < 18; i++) {
    const a = i * tau / 18, x = -35 + 11.5 * sin(a), z = -90 + 11.5 * cos(a)
    const o = frame(x, z, a)
    const n = i % 5 === 0 ? 2 : i % 3 === 0 ? 5 : 7
    o.block(0, 0, 1.16, 9)
    // Stepped ancient plinth
    o(0, 0.28, 0, 2.52, 0.68, 2.52, cRuinDark, 0, 0, box, ruin)
    o(0, 0.68, 0, 2.10, 0.22, 2.10, cBronze, 0, 0, box, metal)
    for (let j = 0; j < n; j++) {
      const h = 1.05 + j * 0.84
      o(0, h, 0, 1.66, 0.835, 1.66, j % 2 ? cRuinDark : cRuinLight, 0, 0, box, ruin)
      if (j === 2 || j === 5) {
        o(0, h, 0, 1.88, 0.22, 1.88, cBronze, 0, 0, box, metal)
        o(0, h, 0, 1.91, 0.055, 1.91, cCyan, 0, 0, box, runeGlow)
      }
      if (j === 3) {
        // Recessed technological energy medallion & vertical conduit channels
        o(0, h, -0.84, 0.90, 0.90, 0.12, cRuinDark, 0, PI / 4, box, ruin)
        o(0, h, -0.91, 0.74, 0.74, 0.10, cBronze, 0, PI / 4, box, metal)
        o(0, h, -0.98, 0.50, 0.50, 0.10, cRuinDark, 0, PI / 4, box, ruin)
        o(0, h, -1.06, 0.30, 0.46, 0.16, cCyan, 0, 0, gem, runeGlow)
        for (const k of [-1, 1]) {
          o(k * 0.64, h - 0.38, -0.85, 0.10, 3.85, 0.14, cBronze, 0, 0, box, metal)
          o(k * 0.64, h - 0.38, -0.91, 0.035, 3.65, 0.05, cCyan, 0, 0, box, runeGlow)
        }
      }
    }
    if (n === 7) {
      o(0, 6.72, 0, 2.24, 0.54, 2.24, cRuinDark, 0, 0, box, ruin)
      if ((i + 1) % 5 && (i + 1) % 3) {
        o(1.9, 7.36, -0.32, 4.38, 0.82, 1.92, cRuinLight, 0, 0, box, ruin)
        o(1.9, 7.12, -1.24, 4.10, 0.08, 0.08, cCyan, 0, 0, box, runeGlow)
      }
    }
    // Overgrown mossy vines & roots wrapping alternating pillars
    if (i % 2 === 0) addOvergrowth(o, 0, 0.4, 0, n * 0.82, 0.92, i * 1.7)
  }

  // Monumental Overgrown Ancient-Tech Archway (inspired by 01_Central_Ruins & 04_Forgotten_Forests)
  function arch(x, z, size) {
    const o = frame(x, z)
    for (const k of [-1, 1]) {
      o.block(k * size, 0, 0.78 * size / 3, 10)
      for (let i = 0; i < 5; i++) {
        o(k * size, (i + 0.47) * size * 0.3, 0, size * 0.39, size * 0.302, size * 0.52,
          i % 2 ? cRuinLight : cRuinDark, 0, 0, box, ruin)
      }
      // Vertical bronze & glowing cyan conduit channels running up each pier
      for (const j of [-1, 1]) {
        o(k * size + j * size * 0.14, size * 0.76, size * 0.26, 0.13, size * 1.42, 0.15, cBronze, 0, 0, box, metal)
        o(k * size + j * size * 0.14, size * 0.76, size * 0.31, 0.045, size * 1.36, 0.05, cCyan, 0, 0, box, runeGlow)
      }
      // Ornate pier medallion
      o(k * size, size * 0.74, size * 0.27, 0.62, 0.62, 0.16, cRuinDark, 0, PI / 4, box, ruin)
      o(k * size, size * 0.74, size * 0.29, 0.42, 0.42, 0.17, cBronze, 0, PI / 4, box, metal)
      o(k * size, size * 0.74, size * 0.32, 0.20, 0.32, 0.16, cCyan, 0, 0, gem, runeGlow)
      o(k * size, 0.28, 0, size * 0.55, 0.86, size * 0.68, cRuinDark, 0, 0, box, ruin)
      o(k * size, 1.50 * size, 0, size * 0.60, 0.56, size * 0.66, cRuinDark, 0, 0, box, ruin)
      o(k * size, 1.50 * size, 0, size * 0.62, 0.12, size * 0.68, cBronze, 0, 0, box, metal)
      // Creeping gnarled roots wrapping arch piers & hanging down
      addOvergrowth(o, k * size, 0.3, 0, size * 1.55, size * 0.28, k * 2.1 + size)
    }
    // Segmented carved stone voussoirs + concentric bronze & glowing cyan tech arc
    for (let i = 0; i < 15; i++) {
      const a = (i + 0.5) * PI / 15
      const ax = size * cos(a), ay = size * (1.5 + sin(a))
      o(ax, ay, 0, size * 0.42, size * 0.215, size * 0.50, i % 2 ? cRuinDark : cRuinLight, 0, a, box, ruin)
      o(ax * 0.96, ay - size * 0.03, size * 0.26, 0.22, 0.22, 0.12, cBronze, 0, a + 0.785, box, metal)
      o(ax * 0.96, ay - size * 0.03, size * 0.28, 0.15, 0.15, 0.11, cCyan, 0, a + 0.785, box, runeGlow)
      // Hanging mossy vines draping below the upper arch!
      if (i >= 3 && i <= 11 && i % 2 === 1) {
        const vLen = 0.75 + (i % 3) * 0.55
        o(ax * 0.92, ay - vLen * 0.55, (i % 4 === 1 ? 1 : -1) * size * 0.18, 0.07, vLen, 0.07, cMossVine, 0.08, 0.06, log, vineMat)
      }
    }
    // Ancient glowing keystone crystal & bronze ring halo
    o(0, size * 2.54, 0, size * 0.34, size * 0.34, size * 0.16, cBronze, 0, 0, torus, metal)
    o(0, size * 2.54, 0, size * 0.24, size * 0.38, size * 0.34, cCyan, 0, 0, gem, runeGlow)
  }

  arch(-35, -99, 7)
  arch(-0.7, -23, 3.4)

  // Erzkluft Cavern: Sealed dark wet granite grotto with zero roof light leaks,
  // hanging rock stalactites, and luminous turquoise mineral crystals!
  const cavern = frame(-90, 40)
  for (let i = 0; i < 28; i++) {
    const a = 0.78 + i * (tau - 1.56) / 27
    const u = 8.0 * sin(a), v = 9.0 * cos(a)
    cavern.block(u, v, 2.18, 7)
    // Outer wall rock + overlapping inner buttress to fully seal crevices
    cavern(u, 2.0, v, rand(3.2, 3.9), rand(5.4, 6.8), 3.3, 0x45443e, rand(0, 1), 0.25, rock, rockMat)
    cavern(u * 1.12, 4.4, v * 1.12, rand(3.6, 4.4), rand(4.2, 5.4), 3.6, 0x3b3a35, rand(0, 1), -0.2, rock, rockMat)
  }
  // Solid overlapping vaulted cavern ceiling slab + craggy rock canopy (zero sky gaps!)
  cavern(0, 7.6, -0.5, 13.8, 4.2, 14.2, 0x383834, 0, 0, rock, rockMat)
  cavern(0, 9.2, -0.5, 14.5, 2.4, 14.8, 0x323330, 0, 0, box, rockMat)
  for (let i = 0; i < 24; i++) {
    cavern(rand(-7.2, 7.2), rand(7.8, 10.2), rand(-7.2, 4.2), rand(3.4, 5.4), rand(2.4, 5.6), rand(3.4, 5.4),
      0x4e4d45, rand(0, 1), rand(-0.4, 0.4), rock, rockMat)
  }
  // Hanging stalactites from cave ceiling
  for (let i = 0; i < 16; i++) {
    cavern(rand(-5.2, 5.2), rand(5.2, 6.4), rand(-5.0, 2.5), rand(0.18, 0.42), rand(1.1, 2.4), rand(0.18, 0.42),
      0x4f4e48, PI, rand(0, 0.2), log, rockMat)
  }
  // Luminous turquoise crystal veins along inner cavern walls
  for (const s of [-1, 1]) for (let i = 0; i < 11; i++) {
    cavern(s * 5.65, rand(0.18, 0.65), rand(-4.6, 3.0), 0.22, rand(0.48, 1.22), 0.24,
      0x4de2da, 0.4, s * 0.42, gem, runeGlow)
  }
}
