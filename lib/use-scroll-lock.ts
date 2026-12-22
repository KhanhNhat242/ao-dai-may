'use client'

import { useEffect } from 'react'

// Số modal đang khoá cuộn (modal lồng nhau / StrictMode chạy effect 2 lần)
let lockCount = 0
let saved: { overflow: string; paddingRight: string } | null = null

/**
 * Khoá cuộn trang khi modal / ảnh lớn đang mở (rule R5).
 * Khoá trên <html> chứ không phải <body>: globals.css đặt `overflow-x: clip` cho html nên
 * overflow của body không lan lên viewport. Bù độ rộng thanh cuộn để trang không bị giật ngang.
 */
export function useScrollLock(active = true) {
  useEffect(() => {
    if (!active) return
    const root = document.documentElement
    if (lockCount === 0) {
      saved = { overflow: root.style.overflow, paddingRight: root.style.paddingRight }
      const scrollbar = window.innerWidth - root.clientWidth
      root.style.overflow = 'hidden'
      if (scrollbar > 0) root.style.paddingRight = `${scrollbar}px`
    }
    lockCount += 1
    return () => {
      lockCount -= 1
      if (lockCount === 0 && saved) {
        root.style.overflow = saved.overflow
        root.style.paddingRight = saved.paddingRight
        saved = null
      }
    }
  }, [active])
}
