import * as T from 'three'
import { foliageTextures } from './textures.js'

const domeVertex = /* glsl */`
  varying vec3 vDir;
  void main() {
    vDir = position;
    gl_Position = (projectionMatrix * vec4(mat3(viewMatrix) * vDir, 1.0)).xyww;
  }
`

const glslNoise = /* glsl */`
  float hash21(vec2 p) {
    vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973));
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }
  float fbm5(vec2 p) {
    float v = 0.0, a = 0.52;
    mat2 rot = mat2(1.62, -1.18, 1.18, 1.62);
    for (int i = 0; i < 5; i++) {
      v += a * vnoise(p);
      p = rot * p + vec2(1.73, 0.91);
      a *= 0.49;
    }
    return v;
  }
`

const domeFragment = /* glsl */`
  uniform vec3 lightDir, moonDir, horizon, zenith, sunColor;
  uniform float day, warm, storm, elapsed, lightning;
  varying vec3 vDir;
  ${glslNoise}

  void main() {
    vec3 ray = normalize(vDir);
    float elev = clamp(ray.y, 0.0, 1.0);
    float sunDot = max(dot(ray, lightDir), 0.0);
    float moonDot = max(dot(ray, moonDir), 0.0);

    // Base atmospheric gradient with warm horizon band
    vec3 skyCol = mix(horizon, zenith, pow(elev, 0.46));

    // Mie forward-scattering golden sunset/sunrise glow near sun
    vec3 scatterHue = mix(vec3(1.0, 0.84, 0.62), vec3(1.0, 0.56, 0.25), warm);
    float horizonFactor = pow(1.0 - elev, 2.2);
    skyCol += (1.0 - storm * 0.72) * day * scatterHue * (
      0.28 * pow(sunDot, 3.0) * (0.4 + 0.6 * horizonFactor) +
      0.85 * pow(sunDot, 28.0) +
      4.5 * pow(sunDot, 1600.0)
    );

    // Subtle crepuscular radial sun rays breaking through cloud deck
    float rayAngle = atan(ray.x - lightDir.x, max(0.05, ray.y - lightDir.y + 0.35));
    float shafts = 0.5 + 0.5 * sin(rayAngle * 14.0 + elapsed * 0.12) * sin(rayAngle * 7.0 - 0.8);
    skyCol += scatterHue * shafts * pow(sunDot, 5.0) * (0.14 + 0.16 * warm) * day * (1.0 - storm * 0.65);

    // Night sky: sharp stars + moon + subtle northern aurora shimmer
    float night = 1.0 - day;
    if (night > 0.02) {
      vec2 starUv = ray.xz / (elev + 0.16);
      float s1 = step(0.9965, hash21(floor(starUv * 240.0)));
      float twinkle = 0.65 + 0.35 * sin(elapsed * 2.4 + hash21(floor(starUv * 240.0) + 7.1) * 40.0);
      skyCol += vec3(0.84, 0.92, 1.0) * s1 * twinkle * night * smoothstep(0.05, 0.35, elev) * (1.0 - storm * 0.85);
      // Moon disc & silvery halo
      skyCol += vec3(0.75, 0.86, 1.0) * night * (1.0 - storm * 0.75) * (
        0.16 * pow(moonDot, 10.0) + 0.55 * pow(moonDot, 120.0) + 3.2 * pow(moonDot, 2400.0)
      );
      // Faint Northern-Highlands aurora veil to the north (-Z)
      float northMask = smoothstep(-0.15, -0.78, ray.z) * smoothstep(0.08, 0.32, elev) * smoothstep(0.75, 0.30, elev);
      float ribbon = vnoise(vec2(ray.x * 5.0 + elapsed * 0.03, elev * 3.5)) * vnoise(vec2(ray.x * 11.0 - elapsed * 0.04, 1.3));
      vec3 auroraCol = mix(vec3(0.09, 0.58, 0.52), vec3(0.18, 0.42, 0.68), elev * 1.4);
      skyCol += auroraCol * smoothstep(0.18, 0.58, ribbon) * northMask * night * (1.0 - storm) * 0.32;
    }

    // Dramatic dark-fantasy brooding clouds (two-layer density + self-shadow + golden silver lining!)
    vec2 proj = ray.xz / (elev + 0.18);
    vec2 drift1 = proj * 0.92 + vec2(elapsed * 0.0085, elapsed * 0.0032);
    vec2 drift2 = proj * 1.65 - vec2(elapsed * 0.0045, elapsed * 0.0062);
    float cBase = fbm5(drift1);
    float cDetail = fbm5(drift2 + cBase * 0.45);
    float density = mix(cBase, cDetail, 0.38) + storm * 0.28;

    // Sample offset toward sun for self-shadowing / dramatic cloud depth
    vec2 sunStep = lightDir.xz * 0.16;
    float cLit = fbm5(drift1 + sunStep);
    float thick = smoothstep(0.32 - storm * 0.14, 0.78, density);
    float horizonFade = smoothstep(0.0, 0.22, elev);
    float cover = thick * horizonFade;

    // Brooding charcoal-slate cloud undersides vs sunlit warm silver-lining rims
    vec3 cloudDark = mix(vec3(0.018, 0.026, 0.045), mix(vec3(0.17, 0.20, 0.24), vec3(0.09, 0.11, 0.14), storm), day);
    vec3 cloudBright = mix(vec3(0.08, 0.12, 0.20), mix(vec3(0.95, 0.89, 0.78), vec3(1.0, 0.68, 0.38), warm * 0.85), day);
    cloudBright *= (1.0 - storm * 0.58);

    float lightThru = clamp(1.0 - (cLit - cBase) * 3.8 - thick * 0.58, 0.0, 1.0);
    vec3 cloudCol = mix(cloudDark, cloudBright, lightThru);
    // Silver lining around the sun edge of dark clouds (Heartlands concept art look!)
    float silver = pow(sunDot, 6.0) * smoothstep(0.85, 0.25, thick) * (1.0 - storm * 0.5) * day;
    cloudCol += mix(vec3(1.0, 0.84, 0.58), vec3(1.0, 0.58, 0.24), warm) * silver * 1.45;
    // Lightning flash illumination inside storm clouds
    cloudCol += vec3(0.68, 0.78, 1.0) * lightning * (0.4 + 0.6 * thick);

    skyCol = mix(skyCol, cloudCol, cover * (0.86 + storm * 0.11));

    // Soft atmospheric ground-horizon haze blend below horizon
    skyCol = mix(horizon * (0.65 + 0.35 * day), skyCol, smoothstep(-0.08, 0.06, ray.y));

    gl_FragColor = vec4(skyCol, 1.0);
  }
`

function buildLake(scene, uniforms) {
  const geo = new T.PlaneGeometry(66, 54, 48, 48).rotateX(-Math.PI * 0.5)
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms,
    vertexShader: /* glsl */`
      uniform float elapsed, storm;
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        // Gentle physical wave undulation
        float amp = 0.028 + storm * 0.032;
        wp.y += sin(wp.x * 0.55 + elapsed * 1.35) * amp
              + cos(wp.z * 0.68 - elapsed * 1.05) * amp * 0.7;
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */`
      varying vec3 vWorld;
      uniform vec3 lightDir, moonDir, horizon, zenith, sunColor, fogColor;
      uniform float day, warm, storm, elapsed, fogDensity;
      ${glslNoise}

      float lakeDist(vec2 p) {
        return length(vec2(p.x - 35.0, (p.y - 45.0) * 1.32)) - 22.0 + 2.2 * sin(p.x * 0.31) * cos(p.y * 0.24);
      }

      float waterH(vec2 p) {
        float w = 0.0;
        w += vnoise(p * 0.95 + vec2(elapsed * 0.42, elapsed * 0.28)) * 0.50;
        w += vnoise(p * 2.35 + vec2(-elapsed * 0.34, elapsed * 0.48)) * 0.28;
        w += vnoise(p * 5.80 + vec2(elapsed * 0.62, -elapsed * 0.51)) * 0.14;
        w += vnoise(p * 12.5 - vec2(elapsed * 0.9, elapsed * 0.7)) * 0.08;
        // Raindrop expanding ripple rings when raining
        if (storm > 0.45) {
          vec2 cell = floor(p * 1.45);
          vec2 f = fract(p * 1.45) - 0.5;
          float phase = fract(elapsed * 1.35 + hash21(cell) * 7.3);
          float r = length(f);
          float ring = sin((r - phase * 0.48) * 52.0) * exp(-abs(r - phase * 0.48) * 18.0) * (1.0 - phase);
          w += ring * 0.22 * storm;
        }
        return w;
      }

      void main() {
        vec2 p = vWorld.xz;
        float ld = lakeDist(p);
        // Smooth water depth estimation from shoreline inward
        float depth = clamp(-ld * 0.18, 0.0, 1.0);

        // Analytical gradient normal for crisp wave lighting
        float eps = 0.08;
        float h0 = waterH(p);
        float hx = waterH(p + vec2(eps, 0.0));
        float hz = waterH(p + vec2(0.0, eps));
        float strength = 0.36 + storm * 0.22;
        vec3 N = normalize(vec3((h0 - hx) * strength / eps, 1.0, (h0 - hz) * strength / eps));

        vec3 V = normalize(cameraPosition - vWorld);
        float NoV = clamp(dot(V, N), 0.0, 1.0);
        float fresnel = 0.04 + 0.96 * pow(1.0 - NoV, 4.2);

        // Reflected sky & brooding cloud tint
        vec3 R = reflect(-V, N);
        float rElev = clamp(R.y, 0.0, 1.0);
        vec3 skyRefl = mix(horizon, zenith, pow(rElev, 0.55));
        float reflCloud = vnoise(R.xz / (rElev + 0.22) * 1.1 + vec2(elapsed * 0.01, 0.0));
        skyRefl = mix(skyRefl, skyRefl * 0.52, smoothstep(0.45, 0.75, reflCloud + storm * 0.25) * 0.55);
        // Approximate dark pine/mountain reflection silhouette near horizon
        float shoreSil = smoothstep(0.22, 0.02, rElev);
        skyRefl = mix(skyRefl, vec3(0.035, 0.055, 0.05) * (0.25 + 0.75 * day), shoreSil * 0.58);

        // Depth-based water body absorption (shallow translucent emerald-amber -> deep alpine teal)
        vec3 shallowBed = vec3(0.16, 0.15, 0.10) * (0.22 + 0.78 * day);
        vec3 shallowWater = vec3(0.05, 0.16, 0.15) * (0.22 + 0.82 * day);
        vec3 deepWater = vec3(0.012, 0.048, 0.068) * (0.25 + 0.75 * day);
        vec3 body = mix(shallowBed, shallowWater, smoothstep(0.0, 0.32, depth));
        body = mix(body, deepWater, smoothstep(0.18, 0.88, depth));

        // Subtle underwater caustic shimmer in shallow water
        float caustic = pow(vnoise(p * 3.2 + vec2(elapsed * 0.5, -elapsed * 0.35)), 3.0);
        body += vec3(0.14, 0.22, 0.18) * caustic * (1.0 - depth) * day * (1.0 - storm * 0.7);

        vec3 col = mix(body, skyRefl, clamp(fresnel * 0.92 + 0.06, 0.0, 0.96));

        // Sun & Moon crisp glittering specular path
        vec3 Hsun = normalize(lightDir + V);
        float sunSpec = pow(max(dot(N, Hsun), 0.0), 260.0) * 2.8 + pow(max(dot(N, Hsun), 0.0), 32.0) * 0.22;
        col += sunColor * sunSpec * day * (1.0 - storm * 0.78);

        vec3 Hmoon = normalize(moonDir + V);
        float moonSpec = pow(max(dot(N, Hmoon), 0.0), 160.0) * 1.1;
        col += vec3(0.68, 0.84, 1.0) * moonSpec * (1.0 - day) * (1.0 - storm * 0.75);

        // Gentle animated shoreline lap foam
        float foamWave = sin(ld * 5.2 - elapsed * 2.4 + h0 * 4.5) * 0.5 + 0.5;
        float shoreBand = smoothstep(0.24, 0.01, depth) * smoothstep(-0.18, 0.02, depth);
        float foam = shoreBand * smoothstep(0.38, 0.82, foamWave + (1.0 - depth) * 0.35);
        col = mix(col, mix(vec3(0.76, 0.80, 0.78), horizon, 0.35) * (0.28 + 0.72 * day), foam * 0.55);

        // Exponential distance fog matching scene fog
        float camDist = length(cameraPosition - vWorld);
        float fogAmt = 1.0 - exp(-pow(camDist * fogDensity, 2.0));
        col = mix(col, fogColor, clamp(fogAmt, 0.0, 1.0));

        float alpha = clamp(smoothstep(-0.08, 0.16, depth) * (0.64 + depth * 0.28 + fresnel * 0.25 + foam * 0.2), 0.0, 0.98);
        gl_FragColor = vec4(col, alpha);
      }
    `
  })
  const water = new T.Mesh(geo, mat)
  water.position.set(35, 0.0, 45)
  water.renderOrder = 2
  scene.add(water)
  return water
}

// Chimney smoke & ambient motes / fireflies / ruin arcane wisps
function buildAtmosphereParticles(scene, random, heightFn) {
  const tex = foliageTextures().particle

  // 1. Floating Dust Motes / Fireflies / Arcane Spores around player & ruins
  const moteCount = 260
  const motePos = new Float32Array(moteCount * 3)
  const moteCol = new Float32Array(moteCount * 3)
  const moteSeed = new Float32Array(moteCount * 3)
  for (let i = 0; i < moteCount; i++) {
    moteSeed[i * 3] = (random() - 0.5) * 34
    moteSeed[i * 3 + 1] = 0.4 + random() * 6.5
    moteSeed[i * 3 + 2] = (random() - 0.5) * 34
    moteCol[i * 3] = 1.0; moteCol[i * 3 + 1] = 0.88; moteCol[i * 3 + 2] = 0.56
  }
  const moteGeo = new T.BufferGeometry()
  moteGeo.setAttribute('position', new T.BufferAttribute(motePos, 3))
  moteGeo.setAttribute('color', new T.BufferAttribute(moteCol, 3))
  const moteMat = new T.PointsMaterial({
    map: tex,
    size: 0.14,
    transparent: true,
    opacity: 0.45,
    vertexColors: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
    toneMapped: false
  })
  const motes = new T.Points(moteGeo, moteMat)
  motes.frustumCulled = false
  scene.add(motes)

  // 2. Chimney Woodsmoke Plumes rising from Grenzwacht cottages
  const chimneys = [
    [16 - 1.62, -49 + 1.6],
    [40 + 1.62, -48 - 1.6],
    [22 - 1.6, -60 - 1.62],
    [33 - 1.6, -60 - 1.62],
    [41 + 0.1, -37 + 2.2]
  ]
  const smokePer = 14
  const smokeCount = chimneys.length * smokePer
  const smokePos = new Float32Array(smokeCount * 3)
  const smokeMeta = []
  for (let c = 0; c < chimneys.length; c++) {
    const [cx, cz] = chimneys[c]
    const baseY = (heightFn ? heightFn(cx, cz) : 5.4) + 6.35
    for (let j = 0; j < smokePer; j++) {
      smokeMeta.push({ cx, cy: baseY, cz, phase: j / smokePer + random() * 0.12, drift: random() * 6.28 })
    }
  }
  const smokeGeo = new T.BufferGeometry()
  smokeGeo.setAttribute('position', new T.BufferAttribute(smokePos, 3))
  const smokeMat = new T.PointsMaterial({
    map: tex,
    color: 0xc2c6c4,
    size: 2.35,
    transparent: true,
    opacity: 0.20,
    depthWrite: false
  })
  const smoke = new T.Points(smokeGeo, smokeMat)
  smoke.frustumCulled = false
  scene.add(smoke)

  return {
    motes,
    smoke,
    update(dt, player, day, storm, elapsed) {
      // Check proximity to Tor der Alten (-35, -90) for cyan arcane energy motes!
      const ruinDist = Math.hypot(player.x + 35, player.z + 90)
      const nearRuins = Math.max(0, Math.min(1, (26 - ruinDist) / 14))
      const night = 1 - day
      moteMat.opacity = (0.28 + night * 0.44 + nearRuins * 0.30) * (1 - storm * 0.65)
      moteMat.size = 0.11 + night * 0.08 + nearRuins * 0.06

      for (let i = 0; i < moteCount; i++) {
        const sx = moteSeed[i * 3], sy = moteSeed[i * 3 + 1], sz = moteSeed[i * 3 + 2]
        // Keep a clean 3m personal radius so particles never clip huge blurry orbs into the camera!
        const rad = Math.hypot(sx, sz)
        const push = rad < 3.6 ? 3.6 / (rad || 0.1) : 1
        const px = player.x + sx * push + Math.sin(elapsed * 0.35 + i) * 1.2
        const pz = player.z + sz * push + Math.cos(elapsed * 0.31 + i * 1.3) * 1.2
        const gy = heightFn ? heightFn(px, pz) : player.y
        const py = gy + 0.35 + ((sy + elapsed * (0.22 + nearRuins * 0.35)) % 5.5)
        motePos[i * 3] = px
        motePos[i * 3 + 1] = py
        motePos[i * 3 + 2] = pz

        // Color blend: golden sunlit dust -> warm fireflies at night -> cyan arcane spores at ruins!
        const pulse = 0.65 + 0.35 * Math.sin(elapsed * 3.1 + i * 2.7)
        const r = (nearRuins > 0.1 ? (1 - nearRuins) * 1.0 + nearRuins * 0.18 : 1.0) * pulse
        const g = (nearRuins > 0.1 ? (1 - nearRuins) * 0.85 + nearRuins * 0.96 : 0.86 + night * 0.08) * pulse
        const b = (nearRuins > 0.1 ? (1 - nearRuins) * 0.45 + nearRuins * 0.92 : 0.52 - night * 0.22) * pulse
        moteCol[i * 3] = r; moteCol[i * 3 + 1] = g; moteCol[i * 3 + 2] = b
      }
      moteGeo.attributes.position.needsUpdate = true
      moteGeo.attributes.color.needsUpdate = true

      // Animate woodsmoke drifting gently from Grenzwacht chimneys
      const vDist = Math.hypot(player.x - 28, player.z + 48)
      smoke.visible = vDist < 120
      if (smoke.visible) {
        smokeMat.opacity = (0.14 + (1 - day) * 0.08) * (1 - storm * 0.3)
        for (let i = 0; i < smokeCount; i++) {
          const m = smokeMeta[i]
          const t = (m.phase + elapsed * 0.085) % 1
          smokePos[i * 3] = m.cx + t * 3.2 + Math.sin(elapsed * 0.9 + m.drift + t * 5) * (0.35 + t * 0.9)
          smokePos[i * 3 + 1] = m.cy + t * 8.5
          smokePos[i * 3 + 2] = m.cz - t * 1.8 + Math.cos(elapsed * 0.7 + m.drift + t * 4) * (0.3 + t * 0.7)
        }
        smokeGeo.attributes.position.needsUpdate = true
      }
    }
  }
}

export function skyCycle(scene, random, sharedUniforms, heightFn) {
  // Primary Sun / Moon directional light with soft shadows
  const sun = new T.DirectionalLight(0xffe4b8, 3.6)
  sun.castShadow = true
  Object.assign(sun.shadow.camera, { left: -36, right: 36, top: 36, bottom: -36, near: 2, far: 185 })
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.bias = -0.00025
  sun.shadow.normalBias = 0.042
  sun.shadow.radius = 2.6

  // Cool sky-bounce fill directional (non-shadow) for cinematic shadow readability
  const fill = new T.DirectionalLight(0x7ca3cf, 0.55)
  fill.position.set(-40, 35, 50)

  // Sky / Earth Hemisphere ambient
  const ambient = new T.HemisphereLight(0xd9e6f4, 0x3b3328, 1.15)
  scene.add(sun, sun.target, fill, ambient)

  // Localized landmark accent lights (zero shadow cost, big visual mood!)
  const villageLantern = new T.PointLight(0xff9b42, 0, 26, 1.45)
  villageLantern.position.set(28, (heightFn ? heightFn(28, -48) : 5.4) + 3.6, -48)
  const gateLantern = new T.PointLight(0xff9a3e, 0, 18, 1.5)
  gateLantern.position.set(28, (heightFn ? heightFn(28, -37) : 5.4) + 3.4, -37)
  const ruinGlow = new T.PointLight(0x2ef0dc, 8.5, 34, 1.35)
  ruinGlow.position.set(-35, (heightFn ? heightFn(-35, -90) : 7.0) + 4.2, -90)
  const caveGlow = new T.PointLight(0x45c8c4, 6.0, 22, 1.4)
  caveGlow.position.set(-90, (heightFn ? heightFn(-90, 40) : 5.0) + 2.5, 40)
  scene.add(villageLantern, gateLantern, ruinGlow, caveGlow)

  scene.fog = new T.FogExp2(0x9eaeb6, 0.0052)

  const uniforms = {
    lightDir: { value: new T.Vector3(0.5, 0.5, -0.6).normalize() },
    moonDir: { value: new T.Vector3(-0.5, 0.5, 0.6).normalize() },
    horizon: { value: new T.Color(0xc8b59b) },
    zenith: { value: new T.Color(0x21354d) },
    sunColor: { value: new T.Color(0xffdfa8) },
    fogColor: { value: scene.fog.color },
    fogDensity: { value: 0.0052 },
    day: { value: 1 },
    warm: { value: 0.4 },
    storm: { value: 0 },
    elapsed: { value: 0 },
    lightning: { value: 0 }
  }

  const sky = new T.Mesh(
    new T.SphereGeometry(1, 44, 28),
    new T.ShaderMaterial({
      uniforms,
      vertexShader: domeVertex,
      fragmentShader: domeFragment,
      side: T.BackSide,
      depthWrite: false
    })
  )
  sky.frustumCulled = false
  sky.renderOrder = -10
  scene.add(sky)

  buildLake(scene, uniforms)
  const particles = buildAtmosphereParticles(scene, random, heightFn)

  // Wind-driven dense rain streaks
  const rainCount = 1600
  const rainGeo = new T.BufferGeometry()
  const lines = new Float32Array(rainCount * 6)
  for (let i = 0; i < lines.length; i += 6) {
    lines[i] = random() * 38 - 19
    lines[i + 1] = random() * 22 - 4
    lines[i + 2] = random() * 38 - 19
    lines[i + 3] = lines[i] + 0.14
    lines[i + 4] = lines[i + 1] + 0.82
    lines[i + 5] = lines[i + 2] + 0.05
  }
  const buffer = new T.BufferAttribute(lines, 3)
  rainGeo.setAttribute('position', buffer)
  const rainMat = new T.LineBasicMaterial({
    color: 0xc8d8e0,
    opacity: 0.34,
    transparent: true,
    depthWrite: false
  })
  const rain = new T.LineSegments(rainGeo, rainMat)
  rain.frustumCulled = false
  scene.add(rain)

  // Dark-fantasy color palette (inspired by Heartlands & Northern Highlands)
  const C = hex => new T.Color(hex)
  const cHorizonWarm = C(0xd99e6b)
  const cHorizonNoon = C(0x9fb3bf)
  const cHorizonStorm = C(0x55646c)
  const cHorizonNight = C(0x111c2b)

  const cZenithDay = C(0x1f3c5c)
  const cZenithStorm = C(0x1c2730)
  const cZenithNight = C(0x050a14)

  const cFogDay = C(0x9eb0b8)
  const cFogWarm = C(0xc29e7e)
  const cFogStorm = C(0x4e5c64)
  const cFogFoggy = C(0x7c8a8f)
  const cFogNight = C(0x0b1320)

  const cSunNoon = C(0xfff0d4)
  const cSunGold = C(0xffa654)
  const cMoon = C(0x7fa8db)
  const cSkyHemiDay = C(0xc9dcf0)
  const cSkyHemiStorm = C(0x6d7f8a)
  const cSkyHemiNight = C(0x284066)
  const cGroundDay = C(0x4a3d2d)
  const cGroundNight = C(0x11151d)

  const clamp01 = n => Math.min(1, Math.max(0, n))
  const state = {
    day: 1,
    storm: 0,
    wetness: 0,
    sunDir: uniforms.lightDir.value,
    fogColor: scene.fog.color,
    setDetail(detail) {
      const low = detail === 'Niedrig'
      const med = detail === 'Mittel'
      const mapDim = low ? 512 : med ? 1024 : 2048
      if (sun.shadow.mapSize.x !== mapDim) {
        sun.shadow.mapSize.set(mapDim, mapDim)
        if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null }
      }
      particles.motes.visible = !low
    }
  }

  let wetness = 0
  let lightning = 0
  let nextFlash = 9

  function update(dt, player, hour, weather, elapsed) {
    const angle = (hour - 6) * Math.PI / 12
    const elev = Math.sin(angle)
    const day = clamp01((elev + 0.16) * 3.1)
    const warm = clamp01((0.76 - elev) * 1.45) * day
    const targetStorm = weather === 'rain' ? 1 : weather === 'fog' ? 0.62 : 0
    const storm = targetStorm

    // Smooth ground wetness transition during rain
    const targetWet = weather === 'rain' ? 1.0 : weather === 'fog' ? 0.35 : 0.0
    wetness += (targetWet - wetness) * Math.min(1, dt * 0.45 + (dt === 0 ? 1 : 0))

    // Occasional dramatic storm lightning flash during heavy rain
    if (weather === 'rain') {
      nextFlash -= dt
      if (nextFlash <= 0) {
        lightning = 0.85
        nextFlash = 8 + random() * 14
      }
    }
    lightning = Math.max(0, lightning - dt * 3.8)

    const sunDir = uniforms.lightDir.value
    sunDir.set(Math.cos(angle) * 0.82, Math.max(0.14, elev), -0.58).normalize()
    uniforms.moonDir.value.set(-Math.cos(angle) * 0.65, Math.max(0.24, -elev + 0.25), -0.52).normalize()

    // Active shadow-casting light follows sun by day, moon by night
    const activeDir = day > 0.12 ? sunDir : uniforms.moonDir.value

    uniforms.elapsed.value = elapsed
    uniforms.storm.value = storm
    uniforms.day.value = day
    uniforms.warm.value = warm
    uniforms.lightning.value = lightning

    uniforms.zenith.value.copy(cZenithDay).lerp(cZenithStorm, storm).lerp(cZenithNight, 1 - day)
    uniforms.horizon.value.copy(cHorizonNoon).lerp(cHorizonWarm, warm).lerp(cHorizonStorm, storm).lerp(cHorizonNight, 1 - day)

    scene.fog.color.copy(cFogDay).lerp(cFogWarm, warm * 0.85)
    if (weather === 'rain') scene.fog.color.lerp(cFogStorm, 0.82)
    else if (weather === 'fog') scene.fog.color.lerp(cFogFoggy, 0.85)
    scene.fog.color.lerp(cFogNight, 1 - day)

    const fogDens = weather === 'fog' ? 0.024 : weather === 'rain' ? 0.0125 : (0.0052 + (1 - day) * 0.0032)
    scene.fog.density = fogDens
    uniforms.fogDensity.value = fogDens

    // Snap shadow target to texel grid to eliminate shadow edge shimmer while walking!
    const snap = 72 / 2048
    const tx = Math.round(player.x / snap) * snap
    const tz = Math.round(player.z / snap) * snap
    sun.target.position.set(tx, player.y, tz)
    sun.position.copy(sun.target.position).addScaledVector(activeDir, 84)

    sun.color.copy(cSunNoon).lerp(cSunGold, warm * 0.88).lerp(cMoon, 1 - day)
    uniforms.sunColor.value.copy(sun.color)
    sun.intensity = (0.65 + day * 3.15) * (1 - storm * 0.62) + lightning * 2.2

    ambient.color.copy(cSkyHemiDay).lerp(cSkyHemiStorm, storm * 0.7).lerp(cSkyHemiNight, 1 - day)
    ambient.groundColor.copy(cGroundDay).lerp(cGroundNight, 1 - day)
    ambient.intensity = 0.58 + day * (0.72 + storm * 0.20) + lightning * 0.5

    fill.color.copy(cSkyHemiDay).lerp(cMoon, 1 - day)
    fill.intensity = (0.35 + day * 0.42) * (1 - storm * 0.4)

    // Warm village firelight glows richly at dusk/night & stormy twilight
    const nightWeight = clamp01(1.15 - day * 1.15 + storm * 0.35)
    const flicker = 0.92 + 0.08 * Math.sin(elapsed * 8.5) + 0.05 * Math.cos(elapsed * 14.2)
    villageLantern.intensity = nightWeight * 16 * flicker
    gateLantern.intensity = nightWeight * 12 * (0.94 + 0.06 * Math.sin(elapsed * 7.1 + 1.3))
    // Ancient ruin cyan glow pulses softly and intensifies at dusk/night
    ruinGlow.intensity = (7.5 + (1 - day) * 14) * (0.86 + 0.14 * Math.sin(elapsed * 2.2))

    // Update shared PBR shader uniforms (terrain wetness, height mist, ruin pulse)
    if (sharedUniforms) {
      sharedUniforms.uWetness.value = wetness
      sharedUniforms.uDay.value = day
      sharedUniforms.uStorm.value = storm
      sharedUniforms.uElapsed.value = elapsed
      sharedUniforms.uFogColor.value.copy(scene.fog.color)
      sharedUniforms.uSunDir.value.copy(sunDir)
    }

    state.day = day
    state.storm = storm
    state.wetness = wetness

    // Update rain streaks
    rain.visible = weather === 'rain'
    if (rain.visible) {
      rain.position.copy(player)
      for (let i = 1; i < lines.length; i += 6) {
        lines[i] -= dt * 22
        if (lines[i] < -4) lines[i] += 22
        lines[i + 3] = lines[i] + 0.82
      }
      buffer.needsUpdate = true
    }

    particles.update(dt, player, day, storm, elapsed)
  }

  update.state = state
  return update
}
