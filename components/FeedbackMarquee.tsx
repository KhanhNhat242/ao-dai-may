'use client'

import { useCallback, useEffect, useRef, useState, type FocusEvent, type PointerEvent, type ReactNode } from 'react'

import type { CustomerQuote } from '@/data/testimonials'
import { noOrphan } from '@/lib/typography'

import { ArrowRightIcon, ChevronRightIcon, PauseIcon, PlayIcon } from './icons'

/** tốc độ tự chạy (px/giây) */
const SPEED = 36
/** thời gian trượt khi bấm nút ← / → */
const NUDGE_MS = 450
/** sau khi nhấc tay (màn hình cảm ứng) chờ một lúc rồi mới chạy lại */
const TOUCH_RESUME_MS = 2500

type Props = {
  quotes: CustomerQuote[]
  reviewsHref: string
  /** tiêu đề + mô tả ở cột trái */
  children: ReactNode
}

/** Chữ cái đầu của chữ đầu và chữ cuối trong tên (không dùng ảnh đại diện của khách) */
const initials = (name: string) => {
  const words = name.trim().split(/\s+/)
  const first = words[0]?.[0] ?? ''
  const last = words.length > 1 ? (words[words.length - 1]?.[0] ?? '') : ''
  return (first + last).toUpperCase()
}

/**
 * Dải lời đề xuất tự chạy từ phải sang trái, lặp vô hạn (REQUIREMENTS 7.3 — 6b, v1.11).
 * Dừng khi rê chuột / focus bàn phím / chạm; có nút Tạm dừng (WCAG 2.2.2); giảm chuyển động → không tự chạy.
 */
export function FeedbackMarquee({ quotes, reviewsHref, children }: Props) {
  const trackRef = useRef<HTMLDivElement>(null)
  const groupRef = useRef<HTMLUListElement>(null)
  const offset = useRef(0)
  const hold = useRef({ hover: false, focus: false, touch: false, nudging: false, inView: true, reduced: false })
  const touchTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [userPaused, setUserPaused] = useState(false)
  const userPausedRef = useRef(false)

  // Dịch dải thẻ; chu kỳ lặp = độ rộng 1 nhóm (nhóm thứ 2 là bản sao nối đuôi)
  const apply = useCallback(() => {
    const track = trackRef.current
    const period = groupRef.current?.offsetWidth ?? 0
    if (!track || period === 0) return
    offset.current = ((offset.current % period) + period) % period
    track.style.transform = `translate3d(${-offset.current}px, 0, 0)`
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotion = () => {
      hold.current.reduced = mq.matches
    }
    syncMotion()
    mq.addEventListener('change', syncMotion)

    // Ngoài màn hình thì không chạy, đỡ tốn pin
    const io = new IntersectionObserver(([entry]) => {
      hold.current.inView = entry?.isIntersecting ?? true
    })
    io.observe(track)

    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(now - last, 64)
      last = now
      const h = hold.current
      if (!h.hover && !h.focus && !h.touch && !h.nudging && h.inView && !h.reduced && !userPausedRef.current) {
        offset.current += (SPEED * dt) / 1000
        apply()
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    window.addEventListener('resize', apply)
    const timer = touchTimer
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      mq.removeEventListener('change', syncMotion)
      window.removeEventListener('resize', apply)
      clearTimeout(timer.current)
    }
  }, [apply])

  // Bấm ← / →: trượt đúng 1 thẻ
  const nudge = (dir: 1 | -1) => {
    const cards = groupRef.current?.children
    if (!cards || cards.length < 2) return
    const step = (cards[1] as HTMLElement).offsetLeft - (cards[0] as HTMLElement).offsetLeft
    const from = offset.current
    const to = from + dir * step
    if (hold.current.reduced) {
      offset.current = to
      apply()
      return
    }
    hold.current.nudging = true
    const start = performance.now()
    const run = (now: number) => {
      const t = Math.min((now - start) / NUDGE_MS, 1)
      const eased = 1 - (1 - t) ** 3
      offset.current = from + (to - from) * eased
      apply()
      if (t < 1) requestAnimationFrame(run)
      else hold.current.nudging = false
    }
    requestAnimationFrame(run)
  }

  const togglePause = () => {
    userPausedRef.current = !userPausedRef.current
    setUserPaused(userPausedRef.current)
  }

  const onPointerEnter = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') hold.current.hover = true
  }
  const onPointerLeave = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') hold.current.hover = false
  }
  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') return
    clearTimeout(touchTimer.current)
    hold.current.touch = true
  }
  const onPointerUp = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') return
    clearTimeout(touchTimer.current)
    touchTimer.current = setTimeout(() => {
      hold.current.touch = false
    }, TOUCH_RESUME_MS)
  }
  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    hold.current.focus = true
    // Đưa thẻ đang focus vào khung nhìn
    const card = (e.target as HTMLElement).closest('li')
    if (card) {
      offset.current = card.offsetLeft - 16
      apply()
    }
  }
  const onBlur = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) hold.current.focus = false
  }

  const renderGroup = (copy: boolean) => (
    <ul
      ref={copy ? undefined : groupRef}
      aria-hidden={copy || undefined}
      inert={copy || undefined}
      className="flex shrink-0 items-stretch gap-[clamp(1rem,1.6vw,1.5rem)] pr-[clamp(1rem,1.6vw,1.5rem)]"
    >
      {quotes.map((item) => (
        <li key={item.author} className="flex w-[min(19rem,78vw)] shrink-0 lg:w-[21rem]">
          <a
            href={reviewsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full origin-bottom flex-col rounded-[1.25rem] transition-transform duration-300 ease-out hover:scale-[1.04] focus-visible:scale-[1.04] motion-reduce:transition-none"
          >
            <figure className="flex h-full flex-col">
              {/* Bong bóng lời nói, đuôi nhọn ở đáy */}
              <blockquote className="relative flex-1 rounded-[1.25rem] bg-white px-6 py-6 text-[1.05rem] leading-relaxed text-ink shadow-soft-sm">
                <p>{noOrphan(item.quote)}</p>
                <span aria-hidden className="absolute -bottom-2 left-9 size-4 rotate-45 rounded-[3px] bg-white" />
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 pl-4">
                <span
                  aria-hidden
                  className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-[0.85rem] font-semibold text-white"
                >
                  {initials(item.author)}
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-semibold text-ink">{item.author}</span>
                  <span className="block text-[0.75rem] font-medium tracking-[0.1em] text-muted uppercase">
                    Đề xuất trên {item.source}
                  </span>
                </span>
              </figcaption>
            </figure>
            <span className="sr-only">(mở trang đánh giá Facebook)</span>
          </a>
        </li>
      ))}
    </ul>
  )

  const ctrlCls =
    'press grid h-12 place-items-center rounded-full border border-muted/70 bg-white text-ink transition-colors hover:border-primary hover:text-primary'

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(16rem,22rem)_minmax(0,1fr)] lg:items-center lg:gap-[clamp(2rem,4vw,4.5rem)]">
      <div>
        {children}
        <div className="mt-7 flex items-center gap-3">
          <button type="button" onClick={() => nudge(-1)} aria-label="Xem lời đề xuất trước" className={`${ctrlCls} w-20`}>
            <ArrowRightIcon className="size-5 rotate-180" />
          </button>
          <button type="button" onClick={() => nudge(1)} aria-label="Xem lời đề xuất tiếp theo" className={`${ctrlCls} w-12`}>
            <ChevronRightIcon className="size-5" />
          </button>
          <button
            type="button"
            onClick={togglePause}
            aria-pressed={userPaused}
            aria-label={userPaused ? 'Chạy tiếp dải lời đề xuất' : 'Tạm dừng dải lời đề xuất'}
            className={`${ctrlCls} w-12`}
          >
            {userPaused ? <PlayIcon className="size-[18px]" /> : <PauseIcon className="size-[18px]" />}
          </button>
        </div>
      </div>

      {/* Dải thẻ: mobile tràn 2 mép, desktop tràn mép phải, mép trái mờ dần */}
      <div
        role="region"
        aria-roledescription="dải trượt"
        aria-label="Lời đề xuất của khách trên Facebook"
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onFocus={onFocus}
        onBlur={onBlur}
        className="-mx-[clamp(1.25rem,4vw,4rem)] overflow-hidden py-6 lg:ml-0 lg:[mask-image:linear-gradient(to_right,transparent,black_2.5rem)]"
      >
        <div ref={trackRef} className="relative flex w-max pl-[clamp(1.25rem,4vw,4rem)] will-change-transform lg:pl-10">
          {renderGroup(false)}
          {renderGroup(true)}
        </div>
      </div>
    </div>
  )
}
