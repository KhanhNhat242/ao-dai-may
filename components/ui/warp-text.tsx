'use client'

import { Mesh, Program, Renderer, Texture, Triangle } from 'ogl'
import { useEffect, useRef, useSyncExternalStore, type ReactNode } from 'react'

import { cn } from '@/lib/utils'

import './warp-text.css'

/**
 * WarpText — chuyển từ React Bits (https://reactbits.dev/text-animations/warp-text, bản JS-CSS) sang TSX.
 * Giữ nguyên shader WebGL (thư viện `ogl`): chữ cong nhẹ, thấu kính theo con trỏ, gợn sóng khi bấm, mở đầu tan dần.
 *
 * Khác bản gốc:
 * - Không tự vẽ chữ ở giữa khung: chữ thật (children) vẫn được trình duyệt dàn trang như bình thường
 *   (class Tailwind theo breakpoint, in hoa, nghiêng, NBSP của noOrphan...), canvas đọc vị trí từng chữ
 *   bằng Range rồi vẽ lại đúng chỗ đó. Vì vậy bố cục, màu (token) và font giữ nguyên.
 * - Chữ thật ở lại trong DOM (chỉ ẩn bằng opacity khi canvas đã vẽ) → SEO, trình đọc màn hình, không JS đều ổn.
 * - Bật giảm chuyển động hoặc không có WebGL → chỉ hiện chữ thường.
 * - Canvas không nhận sự kiện chuột (pointer-events: none) để không che nút bên cạnh; vị trí con trỏ đọc từ window.
 */

const INTRO_MS = 1600
const RIPPLE_LIFE = 1.6
const MAX_CLICKS = 4
const LENS_MODES = { bulge: 0, pinch: 1, swirl: 2 } as const

type Lens = keyof typeof LENS_MODES

const vertex = /* glsl */ `#version 300 es
in vec2 position;
in vec2 uv;
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`

const fragment = /* glsl */ `#version 300 es
precision highp float;

uniform sampler2D uTextTexture;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uPointerActive;
uniform float uTime;
uniform float uWarpStrength;
uniform float uWarpScale;
uniform float uSpeed;
uniform float uPointerInfluence;
uniform float uPointerStrength;
uniform float uRefraction;
uniform float uChromatic;
uniform float uRipple;
uniform float uLens;
uniform float uIntro;
uniform float uReveal;
uniform float uBackdrop;
uniform vec4 uClicks[4];

in vec2 vUv;
out vec4 fragColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 4; i++) {
    value += amplitude * noise(p);
    p *= 2.02;
    amplitude *= 0.5;
  }
  return value;
}

vec4 sampleText(vec2 uv) {
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
    return vec4(0.0);
  }
  return texture(uTextTexture, uv);
}

void main() {
  vec2 uv = vUv;
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  float time = uTime * uSpeed;
  float scale = max(uWarpScale, 0.001);

  vec2 drift = vec2(time * 0.055, -time * 0.045);
  float n1 = fbm(uv * scale * 3.1 + drift);
  float n2 = fbm((uv + 19.17) * scale * 3.4 - drift.yx);
  vec2 ambient = (vec2(n1, n2) - 0.5) * (uWarpStrength * 0.045 + uIntro * 0.18);

  vec2 pointerDelta = uv - uPointer;
  vec2 aspectDelta = vec2(pointerDelta.x * aspect, pointerDelta.y);
  float dist = length(aspectDelta);
  float radius = max(uPointerInfluence, 0.001);
  float t = clamp(dist / radius, 0.0, 1.0);
  float lens = smoothstep(radius, 0.0, dist) * uPointerActive;
  float bulge = t * (1.0 - t) * (1.0 - t) * 6.75 * uPointerActive;
  vec2 dir = dist > 0.0001 ? vec2(aspectDelta.x / aspect, aspectDelta.y) / dist : vec2(0.0);

  float rippleWave = sin(dist * 28.0 - time * 4.2) * 0.5 + 0.5;
  float rippleRing = (rippleWave - 0.5) * uRipple;
  vec2 pointerWarp = dir * rippleRing * bulge * uPointerStrength * 0.016;

  if (uLens > 1.5) {
    float twist = (1.0 - t) * (1.0 - t) * uPointerActive * uPointerStrength * 2.4;
    float s = sin(twist);
    float c = cos(twist);
    vec2 turned = vec2(aspectDelta.x * c - aspectDelta.y * s, aspectDelta.x * s + aspectDelta.y * c);
    pointerWarp += vec2(turned.x / aspect, turned.y) - pointerDelta;
  } else {
    float side = uLens > 0.5 ? -1.0 : 1.0;
    pointerWarp -= dir * side * bulge * uPointerStrength * 0.045;
  }

  vec2 shock = vec2(0.0);
  float shockLight = 0.0;
  for (int i = 0; i < 4; i++) {
    vec4 click = uClicks[i];
    if (click.w <= 0.0) continue;
    vec2 clickDelta = uv - click.xy;
    vec2 clickAspect = vec2(clickDelta.x * aspect, clickDelta.y);
    float clickDist = length(clickAspect);
    float age = click.z;
    float offset = (clickDist - age * 0.9) / (0.06 + age * 0.06);
    float fade = 1.0 - smoothstep(0.0, 1.6, age);
    float energy = exp(-offset * offset) * fade * smoothstep(0.0, 0.08, age) * click.w;
    vec2 clickDir = clickDist > 0.0001 ? vec2(clickAspect.x / aspect, clickAspect.y) / clickDist : vec2(0.0);
    shock -= clickDir * offset * energy * 0.09;
    shockLight += energy;
  }

  vec2 bend = pointerWarp + shock;
  vec2 rest = uv + ambient;
  vec2 splitDir = ambient + bend;
  float splitLen = length(splitDir);
  splitDir = splitLen > 0.00001 ? splitDir / splitLen : vec2(0.7071, 0.7071);
  vec2 split = splitDir * uRefraction * 0.16 * (0.35 + lens * 1.65 + uIntro * 3.0);
  float dispersion = uChromatic * 0.5;

  vec3 ink = vec3(0.0);
  vec3 cover = vec3(0.0);
  vec3 weight = vec3(0.0);
  for (int i = 0; i < 7; i++) {
    float k = 1.0 - float(i) / 3.0;
    vec4 tap = sampleText(rest + bend * (1.0 + dispersion * k) + split * k);
    vec3 band = vec3(max(k, 0.0), 1.0 - abs(k), max(-k, 0.0));
    ink += tap.rgb * band;
    cover += tap.a * band;
    weight += band;
  }
  ink /= weight;
  cover /= weight;
  float a = max(max(cover.r, cover.g), cover.b);
  vec3 color = ink + (a - cover) * uBackdrop;
  color = min(color + (lens + shockLight * 0.5) * cover.g * 0.055, vec3(a));
  fragColor = vec4(color, a) * uReveal;
}
`

const smooth = (value: number) => value * value * (3 - 2 * value)

/** Độ sáng tương đối của màu dạng `rgb(r, g, b)` do getComputedStyle trả về. */
function luminance(cssColor: string): number {
  const [r = 0, g = 0, b = 0] = (cssColor.match(/[\d.]+/g) ?? []).map(Number)
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
}

function applyTextTransform(text: string, transform: string): string {
  if (transform === 'uppercase') return text.toLocaleUpperCase('vi')
  if (transform === 'lowercase') return text.toLocaleLowerCase('vi')
  return text
}

/**
 * Vẽ lại chữ thật lên canvas 2D, đúng vị trí từng ký tự mà trình duyệt đã dàn trang.
 * `pad`: phần canvas tràn ra ngoài khung chữ để hiệu ứng cong không bị cắt mép.
 */
function rasterizeSource(source: HTMLElement, root: HTMLElement, pad: number, dpr: number) {
  const width = root.offsetWidth + pad * 2
  const height = root.offsetHeight + pad * 2
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.floor(width * dpr))
  canvas.height = Math.max(1, Math.floor(height * dpr))
  const ctx = canvas.getContext('2d')
  if (!ctx) return null

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.textAlign = 'left'
  ctx.textBaseline = 'alphabetic'

  const origin = root.getBoundingClientRect()
  const segmenter = new Intl.Segmenter('vi', { granularity: 'grapheme' })
  const range = document.createRange()
  const walker = document.createTreeWalker(source, NodeFilter.SHOW_TEXT)
  let firstInk = ''

  for (let node = walker.nextNode() as Text | null; node; node = walker.nextNode() as Text | null) {
    const el = node.parentElement
    if (!el) continue
    const cs = getComputedStyle(el)
    ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`
    ctx.fillStyle = cs.color
    firstInk ||= cs.color

    for (const { segment, index } of segmenter.segment(node.data)) {
      if (/^\s+$/.test(segment)) continue
      range.setStart(node, index)
      range.setEnd(node, index + segment.length)
      const rect = range.getClientRects()[0]
      if (!rect) continue
      const glyph = applyTextTransform(segment, cs.textTransform)
      const m = ctx.measureText(glyph)
      const contentHeight = m.fontBoundingBoxAscent + m.fontBoundingBoxDescent
      const x = rect.left - origin.left + pad
      const baseline = rect.top - origin.top + pad + (rect.height - contentHeight) / 2 + m.fontBoundingBoxAscent
      ctx.fillText(glyph, x, baseline)
    }
  }
  range.detach()

  return { canvas, width, height, ink: firstInk }
}

const motionQuery = () => window.matchMedia('(prefers-reduced-motion: reduce)')
function subscribeReducedMotion(onChange: () => void) {
  const query = motionQuery()
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

type WarpTextProps = {
  children: ReactNode
  className?: string
  warpStrength?: number
  warpScale?: number
  speed?: number
  lens?: Lens
  pointerInfluence?: number
  pointerStrength?: number
  refraction?: number
  chromatic?: number
  idleDrift?: number
  ripple?: boolean
  clickRipple?: boolean
  intro?: boolean
  /** Phần canvas tràn ra ngoài khung chữ, tính theo em của khung. */
  bleed?: number
}

export function WarpText({
  children,
  className,
  warpStrength = 0.08,
  warpScale = 1.7,
  speed = 0.55,
  lens = 'bulge',
  pointerInfluence = 0.42,
  pointerStrength = 0.38,
  refraction = 0.018,
  chromatic = 0,
  idleDrift = 0.2,
  ripple = true,
  clickRipple = true,
  intro = true,
  bleed = 0.3,
}: WarpTextProps) {
  const rootRef = useRef<HTMLSpanElement>(null)
  const sourceRef = useRef<HTMLSpanElement>(null)
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => motionQuery().matches,
    () => true, // server: chưa biết → coi như giảm chuyển động (chỉ chữ thường)
  )

  useEffect(() => {
    const root = rootRef.current
    const source = sourceRef.current
    if (!root || !source || reducedMotion) return

    let renderer: Renderer
    try {
      renderer = new Renderer({
        webgl: 2,
        alpha: true,
        premultipliedAlpha: true,
        antialias: true,
        dpr: Math.min(window.devicePixelRatio || 1, 2),
      })
    } catch {
      return // không có WebGL → giữ chữ thường
    }
    const gl = renderer.gl
    if (!gl) return

    gl.clearColor(0, 0, 0, 0)
    const canvas = gl.canvas
    canvas.setAttribute('aria-hidden', 'true')
    root.appendChild(canvas)

    const texture = new Texture(gl, {
      generateMipmaps: false,
      premultiplyAlpha: true,
      minFilter: gl.LINEAR,
      magFilter: gl.LINEAR,
      wrapS: gl.CLAMP_TO_EDGE,
      wrapT: gl.CLAMP_TO_EDGE,
    })
    const clicks = Array.from({ length: MAX_CLICKS }, () => [0.5, 0.5, 0, 0])
    const geometry = new Triangle(gl)
    const program = new Program(gl, {
      vertex,
      fragment,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uTextTexture: { value: texture },
        uResolution: { value: new Float32Array([1, 1]) },
        uPointer: { value: new Float32Array([0.5, 0.5]) },
        uPointerActive: { value: 0 },
        uTime: { value: 0 },
        uWarpStrength: { value: warpStrength },
        uWarpScale: { value: warpScale },
        uSpeed: { value: speed },
        uPointerInfluence: { value: pointerInfluence },
        uPointerStrength: { value: pointerStrength },
        uRefraction: { value: refraction },
        uChromatic: { value: chromatic },
        uRipple: { value: ripple ? 1 : 0 },
        uLens: { value: LENS_MODES[lens] },
        uIntro: { value: 0 },
        uReveal: { value: 0 },
        uBackdrop: { value: 0 },
        uClicks: { value: clicks },
      },
    })
    const mesh = new Mesh(gl, { geometry, program })

    let disposed = false
    let contextLost = false
    let visible = true
    let pageVisible = !document.hidden
    let textReady = false
    let introProgress = intro ? 0 : 1
    let rasterVersion = 0
    let raf = 0
    let lastFrame = 0
    let clickSlot = 0
    const startTime = performance.now()
    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, active: 0, inside: false }

    const renderOnce = () => {
      if (!disposed && !contextLost) renderer.render({ scene: mesh })
    }

    const rasterize = async () => {
      const version = ++rasterVersion
      await document.fonts?.ready.catch(() => undefined)
      if (disposed || contextLost || version !== rasterVersion) return

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const pad = parseFloat(getComputedStyle(root).fontSize) * bleed
      const raster = rasterizeSource(source, root, pad, dpr)
      if (!raster || raster.width <= 0 || raster.height <= 0) return

      Object.assign(canvas.style, {
        left: `${-pad}px`,
        top: `${-pad}px`,
        width: `${raster.width}px`,
        height: `${raster.height}px`,
      })
      renderer.dpr = dpr
      renderer.setSize(raster.width, raster.height)
      program.uniforms.uResolution.value[0] = gl.drawingBufferWidth
      program.uniforms.uResolution.value[1] = gl.drawingBufferHeight
      texture.image = raster.canvas
      texture.needsUpdate = true
      program.uniforms.uBackdrop.value = luminance(raster.ink) < 0.5 ? 1 : 0

      if (!textReady) {
        textReady = true
        root.dataset.ready = ''
      }
      renderOnce()
    }

    /** Toạ độ con trỏ trong canvas (0..1, gốc dưới trái như uv), null nếu nằm ngoài. */
    const toCanvas = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width
      const y = 1 - (event.clientY - rect.top) / rect.height
      return x >= 0 && x <= 1 && y >= 0 && y <= 1 ? { x, y } : null
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      const hit = toCanvas(event)
      pointer.inside = !!hit
      if (hit) {
        pointer.tx = hit.x
        pointer.ty = hit.y
      }
    }

    const onPointerDown = (event: PointerEvent) => {
      if (!clickRipple) return
      const hit = toCanvas(event)
      if (!hit) return
      const click = clicks[clickSlot]
      clickSlot = (clickSlot + 1) % MAX_CLICKS
      click[0] = hit.x
      click[1] = hit.y
      click[2] = 0
      click[3] = 1
    }

    const loop = (now: number) => {
      raf = 0
      if (disposed || contextLost) return

      const elapsed = (now - startTime) * 0.001
      const delta = lastFrame ? Math.min(now - lastFrame, 50) : 16
      lastFrame = now

      if (textReady && introProgress < 1) introProgress = Math.min(1, introProgress + delta / INTRO_MS)
      const settle = 1 - introProgress

      // Không có con trỏ → tâm thấu kính trôi chậm quanh giữa chữ
      const drift = Math.min(Math.max(idleDrift, 0), 1)
      const idleX = 0.5 + Math.sin(elapsed * 0.33) * (0.08 + drift * 0.2)
      const idleY = 0.5 + Math.cos(elapsed * 0.27) * (0.06 + drift * 0.2)
      const follow = 1 - Math.exp(-delta / (pointer.inside ? 130 : 470))
      pointer.x += ((pointer.inside ? pointer.tx : idleX) - pointer.x) * follow
      pointer.y += ((pointer.inside ? pointer.ty : idleY) - pointer.y) * follow
      pointer.active += ((pointer.inside ? 1 : drift) - pointer.active) * (1 - Math.exp(-delta / 270))

      for (const click of clicks) {
        if (click[3] <= 0) continue
        click[2] += delta / 1000
        if (click[2] > RIPPLE_LIFE) click[3] = 0
      }

      const u = program.uniforms
      u.uPointer.value[0] = pointer.x
      u.uPointer.value[1] = pointer.y
      u.uPointerActive.value = pointer.active
      u.uTime.value = elapsed
      u.uIntro.value = settle * settle * settle
      u.uReveal.value = textReady ? smooth(Math.min(1, introProgress / 0.45)) : 0

      renderOnce()
      raf = requestAnimationFrame(loop)
    }

    const resume = () => {
      if (visible && pageVisible && !raf && !disposed && !contextLost) raf = requestAnimationFrame(loop)
    }
    const pause = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    const onVisibility = () => {
      pageVisible = !document.hidden
      if (pageVisible) resume()
      else pause()
    }

    const onContextLost = (event: Event) => {
      event.preventDefault()
      contextLost = true
      pause()
      delete root.dataset.ready // quay về chữ thường
    }

    const resizeObserver = new ResizeObserver(() => void rasterize())
    resizeObserver.observe(root)

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) resume()
      else pause()
    })
    intersectionObserver.observe(root)

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    canvas.addEventListener('webglcontextlost', onContextLost)
    document.addEventListener('visibilitychange', onVisibility)
    document.fonts?.addEventListener('loadingdone', rasterize)

    void rasterize()
    resume()

    return () => {
      disposed = true
      pause()
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      canvas.removeEventListener('webglcontextlost', onContextLost)
      document.removeEventListener('visibilitychange', onVisibility)
      document.fonts?.removeEventListener('loadingdone', rasterize)
      if (!contextLost) {
        try {
          if (texture.texture) gl.deleteTexture(texture.texture)
          geometry.remove()
          program.remove()
          gl.getExtension('WEBGL_lose_context')?.loseContext()
        } catch {
          // context đã mất: không cần dọn
        }
      }
      delete root.dataset.ready
      canvas.remove()
    }
  }, [
    reducedMotion,
    warpStrength,
    warpScale,
    speed,
    lens,
    pointerInfluence,
    pointerStrength,
    refraction,
    chromatic,
    idleDrift,
    ripple,
    clickRipple,
    intro,
    bleed,
  ])

  return (
    <span ref={rootRef} className={cn('warp-text', className)}>
      <span ref={sourceRef} className="warp-text__source">
        {children}
      </span>
    </span>
  )
}
