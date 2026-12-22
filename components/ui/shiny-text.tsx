'use client'

import { useEffect, useRef, type ReactNode } from 'react'

import { cn } from '@/lib/utils'

import './shiny-text.css'

/**
 * ShinyText — chuyển từ React Bits (https://reactbits.dev/text-animations/shiny-text, bản JS-CSS) sang TSX.
 * Rút gọn chỉ còn chế độ "loop" (bản gốc còn hover / view / theo con trỏ / glow, dự án không dùng).
 *
 * Khác bản gốc:
 * - Màu nhận biến CSS của design token (vd. `var(--color-primary)`), không viết mã hex trong component (R5).
 * - Bật giảm chuyển động → chữ đứng yên một màu, không chạy vệt sáng.
 * - Chỉ chạy khi chữ đang nằm trong màn hình.
 */

type RGBA = [number, number, number, number]

const EASE_SMOOTH = (t: number) => 0.5 - Math.cos(Math.PI * t) / 2
const FALLOFF = [0, 0.2, 0.4, 0.6, 0.8, 1]

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

/** Đọc màu thật của `var(--token)` trên :root, rồi đổi sang [r, g, b, a] qua canvas. */
function resolveColor(value: string): RGBA | null {
  const varName = value.match(/^var\((--[\w-]+)\)$/)?.[1]
  const raw = varName ? getComputedStyle(document.documentElement).getPropertyValue(varName).trim() : value
  const ctx = document.createElement('canvas').getContext('2d')
  if (!ctx || !raw) return null
  ctx.fillStyle = '#000000'
  ctx.fillStyle = raw
  const resolved = String(ctx.fillStyle)
  if (resolved.startsWith('#')) {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(resolved.slice(i, i + 2), 16))
    return [r, g, b, 1]
  }
  const parts = resolved.match(/[\d.]+/g)
  if (!parts || parts.length < 3) return null
  return [Number(parts[0]), Number(parts[1]), Number(parts[2]), parts.length > 3 ? Number(parts[3]) : 1]
}

/** Trộn 2 màu trong không gian tuyến tính (gamma 2.2) để vệt sáng không bị xỉn ở giữa. */
function blend(from: RGBA, to: RGBA, amount: number): string {
  const channel = (a: number, b: number) =>
    Math.round(Math.pow(Math.pow(a / 255, 2.2) * (1 - amount) + Math.pow(b / 255, 2.2) * amount, 1 / 2.2) * 255)
  const alpha = from[3] * (1 - amount) + to[3] * amount
  return `rgba(${channel(from[0], to[0])}, ${channel(from[1], to[1])}, ${channel(from[2], to[2])}, ${Math.round(alpha * 1000) / 1000})`
}

type ShinyTextProps = {
  children: ReactNode
  /** Màu chữ nền (biến CSS token hoặc màu CSS). */
  color?: string
  /** Màu vệt sáng. */
  shineColor?: string
  /** Thời gian 1 lượt chạy (giây). */
  speed?: number
  /** Nghỉ giữa 2 lượt (giây). */
  delay?: number
  /** Góc gradient (độ). */
  angle?: number
  /** Bề rộng vệt sáng (% bề rộng chữ). */
  shineWidth?: number
  /** Độ mềm mép vệt sáng 0..1. */
  softness?: number
  /** Hướng chạy. */
  direction?: 'left' | 'right'
  className?: string
}

export function ShinyText({
  children,
  color = 'var(--color-ink)',
  shineColor = 'var(--color-primary)',
  speed = 2,
  delay = 0,
  angle = 120,
  shineWidth = 40,
  softness = 0.8,
  direction = 'left',
  className,
}: ShinyTextProps) {
  const rootRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const base = resolveColor(color)
    const shine = resolveColor(shineColor)
    const solid = () => {
      root.style.backgroundImage = `linear-gradient(${color}, ${color})`
    }
    solid()
    if (!base || !shine) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sign = direction === 'right' ? 1 : -1
    const width = clamp(shineWidth, 2, 200)
    const half = width / 2
    const core = half * (1 - clamp(softness, 0, 1))
    const fade = half - core
    const extent = half + 2
    const entry = sign > 0 ? -extent : 100 + extent
    const exit = sign > 0 ? 100 + extent : -extent
    const duration = Math.max(0.1, speed) * 1000
    const pause = Math.max(0, delay) * 1000

    const paint = (pos: number) => {
      const stops: [number, number][] = []
      for (const side of [-1, 1]) {
        for (const f of FALLOFF) stops.push([pos + side * (core + fade * (1 - f)), f * f * (3 - 2 * f)])
      }
      stops.sort((a, b) => a[0] - b[0])
      const list = stops.map(([at, amount]) => `${blend(base, shine, amount)} ${at.toFixed(2)}%`)
      root.style.backgroundImage = `linear-gradient(${angle}deg, ${blend(base, shine, 0)} 0%, ${list.join(', ')}, ${blend(base, shine, 0)} 100%)`
    }

    let raf = 0
    let timer = 0
    let start = 0
    let visible = false

    const stop = () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(timer)
      raf = 0
      timer = 0
    }

    const tick = (now: number) => {
      raf = 0
      const t = clamp((now - start) / duration, 0, 1)
      paint(entry + (exit - entry) * EASE_SMOOTH(t))
      if (t < 1) {
        raf = requestAnimationFrame(tick)
        return
      }
      solid()
      timer = window.setTimeout(run, pause)
    }

    const run = () => {
      timer = 0
      if (!visible || motionQuery.matches) return
      start = performance.now()
      raf = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(([entryItem]) => {
      visible = entryItem.isIntersecting
      if (!visible) {
        stop()
        solid()
      } else if (!raf && !timer) {
        run()
      }
    })
    observer.observe(root)

    const onMotionChange = () => {
      stop()
      solid()
      run()
    }
    motionQuery.addEventListener('change', onMotionChange)

    return () => {
      stop()
      observer.disconnect()
      motionQuery.removeEventListener('change', onMotionChange)
    }
  }, [color, shineColor, speed, delay, angle, shineWidth, softness, direction])

  return (
    <span ref={rootRef} className={cn('shiny-text', className)}>
      {children}
    </span>
  )
}
