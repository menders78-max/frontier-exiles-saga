import * as T from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'

// Cinematic Dark-Fantasy Post-Processing Pipeline (UE5-inspired look).
// Uses HDR HalfFloat MSAA RenderTarget + selective Bloom + Filmic Color Grading /
// Atmospheric Sun-Shaft Glow / Subtle Vignette + OutputPass (ACES Filmic + sRGB).

const gradingShader = {
  uniforms: {
    tDiffuse: { value: null },
    uSunScreen: { value: new T.Vector2(0.5, 0.7) },
    uSunVis: { value: 0.0 },
    uDay: { value: 1.0 },
    uStorm: { value: 0.0 },
    uDamage: { value: 0.0 }
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform vec2 uSunScreen;
    uniform float uSunVis, uDay, uStorm, uDamage;
    varying vec2 vUv;

    void main() {
      vec4 tex = texture2D(tDiffuse, vUv);
      vec3 col = tex.rgb;

      // Subtle dark-fantasy split-toning (cool slate shadows, warm amber highlights)
      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      vec3 shadowTint = mix(vec3(0.92, 0.97, 1.08), vec3(0.86, 0.94, 1.12), 1.0 - uDay);
      vec3 highTint = mix(vec3(1.06, 1.01, 0.93), vec3(0.96, 0.99, 1.04), uStorm * 0.7);
      col *= mix(shadowTint, highTint, smoothstep(0.08, 0.75, lum));

      // Gentle S-curve contrast enhancement & restrained dark-fantasy saturation
      float sat = mix(1.06, 0.88, uStorm * 0.75 + (1.0 - uDay) * 0.25);
      col = mix(vec3(lum), col, sat);
      col = max(col, vec3(0.0));

      // Subtle atmospheric sun-glare / crepuscular haze veil when facing the sun
      if (uSunVis > 0.001) {
        vec2 d = vUv - uSunScreen;
        d.x *= 1.6;
        float dist = length(d);
        float glow = exp(-dist * 2.9) * 0.14 + exp(-dist * 8.5) * 0.12;
        vec3 sunHue = mix(vec3(1.0, 0.72, 0.36), vec3(1.0, 0.88, 0.66), uDay);
        col += sunHue * glow * uSunVis * (1.0 - uStorm * 0.78);
      }

      // Soft cinematic vignette
      vec2 vig = vUv - 0.5;
      float v = 1.0 - dot(vig, vig) * (0.42 + uStorm * 0.22 + (1.0 - uDay) * 0.16);
      col *= clamp(v, 0.55, 1.0);

      // Subtle crimson pulse when damaged
      if (uDamage > 0.001) {
        float edge = smoothstep(0.22, 0.75, length(vig));
        col = mix(col, col * vec3(1.35, 0.48, 0.42), edge * uDamage * 0.65);
      }

      gl_FragColor = vec4(col, tex.a);
    }
  `
}

export class PostFX {
  constructor(renderer, scene, camera) {
    this.renderer = renderer
    this.scene = scene
    this.camera = camera
    this.enabled = true

    const size = renderer.getSize(new T.Vector2())
    const pr = renderer.getPixelRatio()
    const w = Math.max(2, Math.floor(size.x * pr))
    const h = Math.max(2, Math.floor(size.y * pr))

    const rt = new T.WebGLRenderTarget(w, h, {
      type: T.HalfFloatType,
      samples: 4
    })

    this.composer = new EffectComposer(renderer, rt)
    this.composer.setPixelRatio(pr)
    this.composer.setSize(size.x, size.y)

    this.renderPass = new RenderPass(scene, camera)
    this.bloomPass = new UnrealBloomPass(
      new T.Vector2(Math.max(2, w >> 1), Math.max(2, h >> 1)),
      0.26,  // strength (restrained so daylight stays crisp & realistic!)
      0.52,  // radius
      0.95   // threshold (only true HDR emissives/sun glint bloom)
    )
    this.gradePass = new ShaderPass(gradingShader)
    this.outputPass = new OutputPass()

    this.composer.addPass(this.renderPass)
    this.composer.addPass(this.bloomPass)
    this.composer.addPass(this.gradePass)
    this.composer.addPass(this.outputPass)
    this._sunPos = new T.Vector3()
  }

  setDetail(detail) {
    this.enabled = detail === 'Hoch'
    this.resize()
  }

  resize() {
    const size = this.renderer.getSize(new T.Vector2())
    const pr = this.renderer.getPixelRatio()
    this.composer.setPixelRatio(pr)
    this.composer.setSize(size.x, size.y)
    this.bloomPass.resolution.set(
      Math.max(2, Math.floor(size.x * pr * 0.5)),
      Math.max(2, Math.floor(size.y * pr * 0.5))
    )
  }

  update(skyState, damage = 0) {
    if (!this.enabled || !skyState) return
    const u = this.gradePass.uniforms
    u.uDay.value = skyState.day
    u.uStorm.value = skyState.storm
    u.uDamage.value = Math.min(1, damage * 2.5)
    // Project distant sun into screen UV for gentle crepuscular sun-haze glare
    this._sunPos.copy(this.camera.position).addScaledVector(skyState.sunDir, 260)
    this._sunPos.project(this.camera)
    const inFront = this._sunPos.z < 1.0
    const camDot = Math.max(0, this.camera.getWorldDirection(new T.Vector3()).dot(skyState.sunDir))
    u.uSunScreen.value.set(this._sunPos.x * 0.5 + 0.5, this._sunPos.y * 0.5 + 0.5)
    u.uSunVis.value = inFront ? Math.pow(camDot, 2.2) * skyState.day : 0.0
    // Stronger ethereal bloom at night/dusk for torches, warm windows, cyan ruins
    this.bloomPass.strength = 0.22 + (1 - skyState.day) * 0.16
  }

  render() {
    if (this.enabled) {
      this.composer.render()
    } else {
      this.renderer.render(this.scene, this.camera)
    }
  }

  dispose() {
    this.composer.dispose()
  }
}
