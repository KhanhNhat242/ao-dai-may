import type { ReactNode } from 'react'

import { revealDelay } from '@/lib/reveal'
import { noOrphan } from '@/lib/typography'

type Props = {
  title: string
  /** Phần nhấn in nghiêng — chỉ dùng khi mang thông tin chính (giá, ưu đãi), không dùng để trang trí */
  accent?: string
  description?: string
  align?: 'center' | 'left'
  /** Đưa phần nhấn (accent) xuống dòng riêng */
  accentOnNewLine?: boolean
  tone?: 'primary' | 'son'
  id?: string
  children?: ReactNode
}

export function SectionHeading({
  title,
  accent,
  accentOnNewLine,
  description,
  align = 'center',
  tone = 'primary',
  id,
  children,
}: Props) {
  const centered = align === 'center'
  const accentColor = tone === 'son' ? 'text-son' : 'text-primary'
  return (
    <div className={`section-head ${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}`}>
      <h2
        id={id}
        data-reveal="up"
        className="font-display text-[clamp(2.1rem,1.5rem+2.4vw,3.6rem)] leading-[1.08] font-semibold text-ink"
      >
        {noOrphan(title)}
        {accent ? (
          <>
            {' '}
            <em className={`font-medium ${accentColor} ${accentOnNewLine ? 'block' : ''}`}>{noOrphan(accent)}</em>
          </>
        ) : null}
      </h2>
      {description ? (
        <p
          data-reveal="up"
          style={revealDelay(80)}
          className={`mt-4 text-[1rem] leading-relaxed text-muted sm:text-[1.05rem] ${centered ? 'mx-auto max-w-xl' : 'max-w-lg'}`}
        >
          {noOrphan(description)}
        </p>
      ) : null}
      {children}
    </div>
  )
}
