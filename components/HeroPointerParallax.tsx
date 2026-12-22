'use client'

import { useEffect, useRef } from 'react'

/**
 * Ghi vị trí con trỏ (-1..1) vào biến CSS --hero-px / --hero-py của section Hero chứa nó.
 * CSS `.hero-follow` đọc biến này để dịch nhẹ ảnh toàn thân. Rời section → về giữa.
 * Chỉ chạy với chuột (pointer: fine) và khi không bật giảm chuyển động. Không render gì.
 */
export function HeroPointerParallax() {
  const markerRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const section = markerRef.current?.closest('section')
    if (!section) return
    const canFollow = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)')

    let raf = 0
    const set = (x: number, y: number) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        section.style.setProperty('--hero-px', x.toFixed(3))
        section.style.setProperty('--hero-py', y.toFixed(3))
      })
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !canFollow.matches) return
      const r = section.getBoundingClientRect()
      set(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1)
    }
    const onLeave = () => set(0, 0)

    section.addEventListener('pointermove', onMove)
    section.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      section.removeEventListener('pointermove', onMove)
      section.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <span ref={markerRef} hidden />
}
