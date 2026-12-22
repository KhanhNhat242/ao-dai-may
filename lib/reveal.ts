import type { CSSProperties } from 'react'

/** style cho [data-reveal]: độ trễ xuất hiện (ms) — CSS đọc biến --reveal-delay */
export const revealDelay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as CSSProperties

/** style cho .section-y: padding dọc mobile/desktop (px) theo bảng REQUIREMENTS 7.3 */
export const sectionPadding = (mobile: number, desktop: number) =>
  ({ '--py-m': mobile, '--py-d': desktop }) as CSSProperties
