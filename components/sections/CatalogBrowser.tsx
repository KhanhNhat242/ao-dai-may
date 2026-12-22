'use client'

import Image from 'next/image'
import type { CSSProperties } from 'react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

import {
  CATALOG_SHOWCASE,
  CATEGORIES,
  CATEGORY_LABELS,
  catalog,
  formatSizes,
  type Category,
  type Dress,
} from '@/data/catalog'
import { CardHandGallery, type FanCardItem } from '@/components/ui/card-hand-gallery'
import { requestBooking } from '@/lib/booking-bus'
import { revealDelay } from '@/lib/reveal'
import { useScrollLock } from '@/lib/use-scroll-lock'

import { CalendarIcon, CheckIcon, ChevronLeftIcon, ChevronRightIcon, CloseIcon } from '../icons'

type Filter = 'all' | Category

// Lưới moodboard (REQUIREMENTS 7.5 — v1.7), viết bằng class Tailwind ngay tại đây.
// a–j: 10 ảnh theo thứ tự CATALOG_SHOWCASE; p q r s: chú thích tên nhóm (chỉ desktop).
// Mobile 2 cột so le; desktop (lg) 5 cột, cụm trên và cụm dưới lệch nhau.
const MOOD_GRID = [
  'grid grid-cols-2 gap-3 [--mb-row:clamp(2.75rem,12vw,4.5rem)] grid-rows-[repeat(14,var(--mb-row))]',
  "[grid-template-areas:'b_c'_'b_c'_'b_c'_'a_c'_'a_f'_'a_f'_'d_f'_'d_e'_'g_e'_'g_h'_'g_h'_'i_h'_'i_j'_'i_j']",
  'lg:[--mb-row:clamp(2.6rem,3.4vw,4.75rem)] lg:gap-[clamp(0.75rem,1vw,1.25rem)]',
  'lg:grid-cols-[1fr_1.05fr_1.15fr_1fr_0.9fr] lg:grid-rows-[repeat(12,var(--mb-row))]',
  "lg:[grid-template-areas:'._b_p_d_.'_'._b_c_d_.'_'._b_c_d_f'_'a_b_c_q_f'_'a_b_c_e_f'_'a_b_c_e_f'_'a_._c_e_j'_'r_g_h_i_j'_'._g_h_i_j'_'._g_h_i_j'_'._g_h_i_j'_'._g_h_i_s']",
].join(' ')

// 10 ô a–j theo đúng thứ tự CATALOG_SHOWCASE
const MOOD_AREAS = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'] as const
// Ô ngang/thấp cắt quanh phần thân trên, ô dọc giữ đầu ảnh
const MOOD_POS: Partial<Record<(typeof MOOD_AREAS)[number], string>> = {
  a: 'object-[50%_22%]',
  d: 'object-[50%_18%]',
  e: 'object-[50%_24%]',
  f: 'object-[50%_20%]',
}
// Chú thích tên nhóm đặt cạnh ảnh của nhóm đó (chỉ desktop); bấm để chuyển tab
const MOOD_CAPTIONS: { area: 'p' | 'q' | 'r' | 's'; category: Category; align: string }[] = [
  { area: 'p', category: 'cach-tan', align: 'items-end justify-start' },
  { area: 'q', category: 'co-phuc', align: 'items-center justify-start' },
  { area: 'r', category: 'truyen-thong', align: 'items-start justify-end' },
  { area: 's', category: 'cuoi-hoi', align: 'items-start justify-start' },
]
const MOOD_DRESSES = CATALOG_SHOWCASE.map((code) => catalog.find((d) => d.code === code)).filter(
  (d): d is Dress => Boolean(d),
)
const MORE_DRESSES = catalog.filter((d) => !(CATALOG_SHOWCASE as readonly string[]).includes(d.code))

/** Moodboard đầu tab "Tất cả": ảnh xếp so le, mỗi ô vẫn ghi mã + size còn bằng chữ */
function Moodboard({ onOpen, onFilter }: { onOpen: (code: string) => void; onFilter: (category: Category) => void }) {
  return (
    <div className={MOOD_GRID}>
      {MOOD_DRESSES.map((dress, i) => {
        const area = MOOD_AREAS[i]
        const sizes = formatSizes(dress.availableSizes)
        return (
          <button
            key={dress.code}
            type="button"
            onClick={() => onOpen(dress.code)}
            data-reveal="up"
            style={{ gridArea: area, ...revealDelay((i % 5) * 60) }}
            aria-label={`Xem ảnh mẫu ${dress.name} (${dress.code}), còn size ${sizes}`}
            className="group relative min-h-0 overflow-hidden rounded-[0.9rem] bg-mist sm:rounded-[1.1rem]"
          >
            <Image
              src={dress.images[0].src}
              alt={dress.images[0].alt}
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 20vw, 46vw"
              className={`object-cover transition-transform duration-700 group-hover:scale-[1.04] ${MOOD_POS[area] ?? 'object-top'}`}
            />
            <span className="absolute bottom-2 left-2 max-w-[calc(100%-1rem)] truncate rounded-md bg-white px-2 py-1 text-left text-[0.75rem] leading-none font-semibold text-ink sm:bottom-3 sm:left-3">
              <span className="font-bold tracking-wider">{dress.code}</span>
              <span className="font-medium text-muted"> · {sizes}</span>
            </span>
          </button>
        )
      })}

      {MOOD_CAPTIONS.map((cap) => (
        <div key={cap.area} style={{ gridArea: cap.area }} className={`hidden min-h-0 lg:flex ${cap.align}`}>
          <button
            type="button"
            onClick={() => onFilter(cap.category)}
            aria-label={`Xem nhóm ${CATEGORY_LABELS[cap.category]}`}
            className="group inline-flex min-h-11 items-center gap-1 font-display text-[clamp(1.25rem,0.9rem+0.6vw,1.6rem)] leading-none font-medium text-ink italic transition-colors hover:text-primary"
          >
            {CATEGORY_LABELS[cap.category]}
            <ChevronRightIcon className="size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
          </button>
        </div>
      ))}
    </div>
  )
}

/** Tab nhóm: các mẫu xòe như bộ bài, mẫu đang chọn nhấc lên kèm mã, size còn và nút đặt lịch */
function CategoryHand({ dresses, onOpen }: { dresses: Dress[]; onOpen: (code: string) => void }) {
  const cards: FanCardItem[] = dresses.map((dress) => {
    const sizes = formatSizes(dress.availableSizes)
    return {
      id: dress.code,
      src: dress.images[0].src,
      eyebrow: dress.code,
      title: dress.name,
      ariaLabel: `${dress.name} (${dress.code}), còn size ${sizes}`,
      description: (
        <>
          <p>{dress.categories.map((c) => CATEGORY_LABELS[c]).join(' · ')}</p>
          {/* Inclusive: size còn hiển thị bằng chữ */}
          <p className="mt-1">
            Còn size: <strong className="font-semibold text-ink">{sizes}</strong>
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 md:justify-start">
            <button
              type="button"
              onClick={() => onOpen(dress.code)}
              className="inline-flex min-h-11 items-center text-[0.9rem] font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary"
            >
              Xem {dress.images.length > 1 ? `${dress.images.length} ảnh` : 'ảnh lớn'}
            </button>
          </div>
        </>
      ),
    }
  })

  return (
    <div data-reveal="up" className="mx-auto max-w-6xl">
      <CardHandGallery cards={cards} cardWidth={250} />
    </div>
  )
}

function Lightbox({ dress, onClose }: { dress: Dress; onClose: () => void }) {
  const [index, setIndex] = useState(0)
  const total = dress.images.length
  const go = useCallback((step: number) => setIndex((i) => (i + step + total) % total), [total])
  useScrollLock()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
    }
  }, [go, onClose])

  const image = dress.images[index]
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Ảnh mẫu ${dress.name}`}
      className="fixed inset-0 z-[60] flex flex-col bg-ink/92 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="container-site flex items-center justify-between py-4 text-white" onClick={(e) => e.stopPropagation()}>
        <div>
          <p className="text-[0.75rem] font-semibold tracking-[0.18em] text-cloud-50/80 uppercase">Mã {dress.code}</p>
          <p className="font-display text-[1.5rem] font-semibold">{dress.name}</p>
          <p className="text-[0.9rem] text-white/85">Còn size: {formatSizes(dress.availableSizes)}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng"
          className="grid size-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
        >
          <CloseIcon className="size-6" />
        </button>
      </div>

      <div className="relative min-h-0 flex-1" onClick={(e) => e.stopPropagation()}>
        <Image
          key={index}
          src={image.src}
          alt={image.alt}
          fill
          placeholder="blur"
          sizes="100vw"
          className="lightbox-fade object-contain"
        />
        {total > 1 ? (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Ảnh trước"
              className="absolute top-1/2 left-3 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-soft sm:left-8"
            >
              <ChevronLeftIcon className="size-6" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Ảnh sau"
              className="absolute top-1/2 right-3 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-soft sm:right-8"
            >
              <ChevronRightIcon className="size-6" />
            </button>
          </>
        ) : null}
      </div>

      <div className="container-site flex flex-wrap items-center justify-between gap-4 py-4" onClick={(e) => e.stopPropagation()}>
        <ul className="flex gap-2">
          {dress.images.map((img, i) => (
            <li key={img.alt}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Xem ảnh ${i + 1}`}
                className={`relative block h-16 w-12 overflow-hidden rounded-lg ring-2 transition ${
                  i === index ? 'ring-white' : 'opacity-60 ring-transparent hover:opacity-100'
                }`}
              >
                <Image src={img.src} alt="" fill sizes="48px" className="object-cover object-top" />
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => {
            onClose()
            requestBooking(dress.code)
          }}
          className="press inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[0.92rem] font-semibold text-primary transition-colors hover:bg-cloud-50"
        >
          <CalendarIcon className="size-4" />
          Đặt lịch thử mẫu này
        </button>
      </div>
    </div>
  )
}

/** Modal "Xem thêm": xem lần lượt từng mẫu còn lại ở kích thước lớn (REQUIREMENTS 7.5 — v1.7) */
function CollectionViewer({ dresses, onClose }: { dresses: Dress[]; onClose: () => void }) {
  const [index, setIndex] = useState(0)
  const total = dresses.length
  const go = useCallback((step: number) => setIndex((i) => (i + step + total) % total), [total])
  useScrollLock()
  const closeRef = useRef<HTMLButtonElement>(null)
  const stripRef = useRef<HTMLUListElement>(null)
  // Nút đã mở modal; chỉ ghi lần đầu (StrictMode chạy effect 2 lần khi dev)
  const openerRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    // Giữ focus trong modal khi mở, trả focus về nút "Xem thêm" khi đóng
    if (!openerRef.current) openerRef.current = document.activeElement as HTMLElement | null
    const opener = openerRef.current
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      // Chỉ trả focus khi chưa có nơi khác nhận (vd. form đặt lịch đã focus ô họ tên)
      const active = document.activeElement
      if (!active || active === document.body) opener?.focus({ preventScroll: true })
    }
  }, [go, onClose])

  // Đưa ảnh nhỏ của mẫu đang xem vào giữa dải
  useEffect(() => {
    stripRef.current?.children[index]?.scrollIntoView({ block: 'nearest', inline: 'center' })
  }, [index])

  const dress = dresses[index]
  if (!dress) return null
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="viewer-title" className="fixed inset-0 z-[60] flex flex-col bg-ink/95">
      <div className="container-site flex items-start justify-between gap-4 py-4 text-white">
        <div aria-live="polite">
          <p className="text-[0.8rem] font-semibold tracking-[0.14em] text-white/80 uppercase">
            Mẫu {index + 1}/{total} · Mã {dress.code}
          </p>
          <p id="viewer-title" className="font-display text-[clamp(1.4rem,1.1rem+1vw,1.9rem)] leading-tight font-semibold">
            {dress.name}
          </p>
          <p className="text-[0.9rem] text-white/85">
            {dress.categories.map((c) => CATEGORY_LABELS[c]).join(' · ')} · Còn size:{' '}
            <strong className="font-semibold text-white">{formatSizes(dress.availableSizes)}</strong>
          </p>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Đóng"
          className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
        >
          <CloseIcon className="size-6" />
        </button>
      </div>

      {/* Tất cả ảnh của mẫu, cao hết khung; nhiều ảnh thì cuộn ngang */}
      <div className="relative min-h-0 flex-1">
        <div className="no-scrollbar h-full snap-x overflow-x-auto px-16 sm:px-24">
          {/* Desktop: chia đều bề ngang cho số ảnh của mẫu để thấy hết; mobile: mỗi ảnh 78vw, vuốt ngang */}
          <ul
            key={dress.code}
            style={{ '--n': dress.images.length } as CSSProperties}
            className="lightbox-fade mx-auto flex h-full w-max gap-3 sm:gap-4"
          >
            {dress.images.map((img) => (
              <li
                key={img.alt}
                className="relative h-full w-[78vw] shrink-0 snap-center sm:w-[min(60vw,calc((100dvh-12rem)*2/3))] lg:w-[min(calc((100vw-12rem)/var(--n)-1rem),calc((100dvh-12rem)*2/3))]"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 30vw, 78vw"
                  className="object-contain"
                />
              </li>
            ))}
          </ul>
        </div>
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Mẫu trước"
          className="absolute top-1/2 left-3 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-soft sm:left-6"
        >
          <ChevronLeftIcon className="size-6" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Mẫu sau"
          className="absolute top-1/2 right-3 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-soft sm:right-6"
        >
          <ChevronRightIcon className="size-6" />
        </button>
      </div>

      <div className="container-site flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
        <ul ref={stripRef} aria-label="Chọn mẫu" className="no-scrollbar flex min-w-0 gap-2 overflow-x-auto py-1">
          {dresses.map((d, i) => (
            <li key={d.code} className="shrink-0">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Xem mẫu ${d.code} – ${d.name}`}
                aria-current={i === index ? 'true' : undefined}
                className={`relative block h-16 w-12 overflow-hidden rounded-lg ring-2 transition ${
                  i === index ? 'ring-white' : 'opacity-60 ring-transparent hover:opacity-100'
                }`}
              >
                <Image src={d.images[0].src} alt="" fill sizes="48px" className="object-cover object-top" />
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => {
            onClose()
            requestBooking(dress.code)
          }}
          className="press inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 text-[0.92rem] font-semibold whitespace-nowrap text-primary transition-colors hover:bg-cloud-50"
        >
          <CalendarIcon className="size-4" />
          Đặt lịch thử {dress.code}
        </button>
      </div>
    </div>
  )
}

export function CatalogBrowser() {
  const [filter, setFilter] = useState<Filter>('all')
  const [viewerOpen, setViewerOpen] = useState(false)
  const [openCode, setOpenCode] = useState<string | null>(null)

  const counts = useMemo(() => {
    const map = { all: catalog.length } as Record<Filter, number>
    for (const c of CATEGORIES) map[c] = catalog.filter((d) => d.categories.includes(c)).length
    return map
  }, [])

  const list = useMemo(() => (filter === 'all' ? catalog : catalog.filter((d) => d.categories.includes(filter))), [filter])
  const openDress = openCode ? catalog.find((d) => d.code === openCode) : undefined
  const closeLightbox = useCallback(() => setOpenCode(null), [])
  const closeViewer = useCallback(() => setViewerOpen(false), [])
  const anchorRef = useRef<HTMLDivElement>(null)
  // Đổi nhóm: nếu thanh lọc đang dính (đã cuộn qua đầu catalog) thì đưa người xem về đầu kết quả mới
  const selectFilter = useCallback((value: Filter) => {
    setFilter(value)
    const anchor = anchorRef.current
    const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) * 16 || 64
    if (anchor && anchor.getBoundingClientRect().top < headerH) {
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      anchor.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
    }
  }, [])

  const filters: { value: Filter; label: string }[] = [
    { value: 'all', label: 'Tất cả' },
    ...CATEGORIES.map((c) => ({ value: c, label: CATEGORY_LABELS[c] })),
  ]

  return (
    <>
      {/* Mốc để cuộn về đầu kết quả khi đổi nhóm lúc thanh lọc đang dính */}
      <div ref={anchorRef} aria-hidden className="scroll-mt-(--header-h)" />
      {/* Thanh lọc: dính ngay dưới header trong phạm vi catalog; cuộn ngang trên mobile */}
      <div className="sticky top-(--header-h) z-40 -mx-[clamp(1.25rem,4vw,4rem)] bg-cream py-2">
        <div
          role="group"
          aria-label="Lọc theo nhóm mẫu"
          className="no-scrollbar flex snap-x gap-2 overflow-x-auto px-[clamp(1.25rem,4vw,4rem)] py-1 lg:justify-center"
        >
          {filters.map((f) => {
            const active = f.value === filter
            return (
              <button
                key={f.value}
                type="button"
                aria-pressed={active}
                onClick={() => selectFilter(f.value)}
                className={`press inline-flex h-11 shrink-0 snap-start items-center gap-2 rounded-full border px-4.5 text-[0.92rem] font-semibold sm:px-5 ${
                  active
                    ? 'border-primary bg-primary text-white'
                    : 'border-muted/70 bg-white text-ink hover:border-primary hover:text-primary'
                }`}
              >
                {active ? <CheckIcon className="size-4" /> : null}
                {f.label}
                <span className={`text-[0.78rem] font-medium ${active ? 'text-white/85' : 'text-muted'}`}>{counts[f.value]}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Kết quả lọc: hiện bằng chữ + thông báo cho trình đọc màn hình */}
      <p aria-live="polite" className="mt-4 mb-7 text-center text-[0.95rem] text-muted sm:mt-5 sm:mb-10">

      </p>

      {filter === 'all' ? (
        <>
          <Moodboard onOpen={setOpenCode} onFilter={selectFilter} />
          {MORE_DRESSES.length > 0 ? (
            <div data-reveal="up" className="mt-10 flex justify-center sm:mt-14">
              <button
                type="button"
                onClick={() => setViewerOpen(true)}
                aria-haspopup="dialog"
                className="press inline-flex h-12 items-center gap-2 rounded-full border border-muted/70 bg-white px-7 text-[0.95rem] font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
              >
                Xem thêm {MORE_DRESSES.length} mẫu
                <ChevronRightIcon className="size-4" />
              </button>
            </div>
          ) : null}
        </>
      ) : (
        <CategoryHand key={filter} dresses={list} onOpen={setOpenCode} />
      )}

      {/* Modal render ra document.body: không bị lớp nào trong section (thẻ xòe bài, thanh lọc dính) đè lên */}
      {openDress ? createPortal(<Lightbox dress={openDress} onClose={closeLightbox} />, document.body) : null}
      {viewerOpen ? createPortal(<CollectionViewer dresses={MORE_DRESSES} onClose={closeViewer} />, document.body) : null}
    </>
  )
}
