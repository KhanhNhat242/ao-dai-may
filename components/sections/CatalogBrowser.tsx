'use client'

import Image from 'next/image'
import { useCallback, useEffect, useMemo, useState } from 'react'

import {
  CATEGORIES,
  CATEGORY_LABELS,
  CATEGORY_NOTES,
  catalog,
  formatSizes,
  type Category,
  type Dress,
} from '@/data/catalog'
import { requestBooking } from '@/lib/booking-bus'
import { revealDelay } from '@/lib/reveal'
import { noOrphan } from '@/lib/typography'

import { CalendarIcon, CheckIcon, ChevronLeftIcon, ChevronRightIcon, CloseIcon } from '../icons'

type Filter = 'all' | Category
const PAGE_SIZE = 12

function DressCard({ dress, index, onOpen }: { dress: Dress; index: number; onOpen: () => void }) {
  const [cover, hover] = dress.images
  const groups = dress.categories.map((c) => CATEGORY_LABELS[c]).join(' · ')
  return (
    <li data-reveal="up" style={revealDelay((index % 4) * 60)} className="group flex">
      {/* Lookbook: ảnh là chính, chữ chú thích bên dưới — không bọc thêm thẻ */}
      <article className="flex w-full flex-col">
        <button
          type="button"
          onClick={onOpen}
          className="relative block aspect-[3/4] w-full overflow-hidden rounded-[1rem] bg-mist sm:rounded-[1.25rem]"
          aria-label={`Xem ảnh mẫu ${dress.name} (${dress.code})`}
        >
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 24vw, (min-width: 768px) 32vw, 48vw"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
          />
          {hover ? (
            <Image
              src={hover.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 24vw, (min-width: 768px) 32vw, 48vw"
              className="object-cover object-top opacity-0 transition-opacity duration-500 group-hover:opacity-100 max-lg:hidden"
            />
          ) : null}
          <span className="absolute top-2 left-2 rounded-md bg-white px-2 py-0.5 text-[0.75rem] font-bold tracking-wider text-ink sm:top-3 sm:left-3">
            {dress.code}
          </span>
          {dress.images.length > 1 ? (
            <span className="absolute right-2 bottom-2 rounded-md bg-ink/70 px-2 py-0.5 text-[0.75rem] font-medium text-white sm:right-3 sm:bottom-3">
              {dress.images.length} ảnh
            </span>
          ) : null}
        </button>

        <div className="flex flex-1 flex-col pt-3 sm:pt-4">
          <h3 className="font-display text-[1.2rem] leading-snug font-semibold text-ink sm:text-[1.4rem]">{noOrphan(dress.name)}</h3>
          <p className="mt-0.5 text-[0.8rem] text-muted sm:text-[0.85rem]">{groups}</p>
          {/* Inclusive: size còn hiển thị bằng chữ */}
          <p className="mt-1.5 mb-2 text-[0.85rem] leading-snug text-muted sm:text-[0.9rem]">
            Còn size: <strong className="font-semibold text-ink">{formatSizes(dress.availableSizes)}</strong>
          </p>
          <button
            type="button"
            onClick={() => requestBooking(dress.code)}
            aria-label={`Đặt lịch thử mẫu ${dress.code} – ${dress.name}`}
            className="press mt-auto inline-flex min-h-11 w-fit items-center gap-1.5 text-[0.88rem] font-semibold whitespace-nowrap text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary sm:text-[0.92rem]"
          >
            <CalendarIcon className="size-4 shrink-0" />
            <span className="sm:hidden">Đặt lịch thử</span>
            <span className="hidden sm:inline">Đặt lịch thử mẫu này</span>
          </button>
        </div>
      </article>
    </li>
  )
}

function Lightbox({ dress, onClose }: { dress: Dress; onClose: () => void }) {
  const [index, setIndex] = useState(0)
  const total = dress.images.length
  const go = useCallback((step: number) => setIndex((i) => (i + step + total) % total), [total])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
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

export function CatalogBrowser() {
  const [filter, setFilter] = useState<Filter>('all')
  const [limit, setLimit] = useState(PAGE_SIZE)
  const [openCode, setOpenCode] = useState<string | null>(null)

  const counts = useMemo(() => {
    const map = { all: catalog.length } as Record<Filter, number>
    for (const c of CATEGORIES) map[c] = catalog.filter((d) => d.categories.includes(c)).length
    return map
  }, [])

  const list = useMemo(() => (filter === 'all' ? catalog : catalog.filter((d) => d.categories.includes(filter))), [filter])
  const visible = list.slice(0, limit)
  const openDress = openCode ? catalog.find((d) => d.code === openCode) : undefined
  const closeLightbox = useCallback(() => setOpenCode(null), [])

  const filters: { value: Filter; label: string }[] = [
    { value: 'all', label: 'Tất cả' },
    ...CATEGORIES.map((c) => ({ value: c, label: CATEGORY_LABELS[c] })),
  ]

  return (
    <>
      {/* Thanh lọc: cuộn ngang trên mobile */}
      <div className="relative -mx-[clamp(1.25rem,4vw,4rem)]">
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
                onClick={() => {
                  setFilter(f.value)
                  setLimit(PAGE_SIZE)
                }}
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
        <strong className="font-semibold text-ink">
          {list.length} mẫu{filter === 'all' ? '' : ` · ${CATEGORY_LABELS[filter]}`}
        </strong>
        {filter === 'all' ? null : <>. {noOrphan(CATEGORY_NOTES[filter])}</>}
      </p>

      <ul key={filter} className="grid grid-cols-2 gap-x-3.5 gap-y-8 sm:gap-x-4 sm:gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-12 xl:gap-x-7">
        {visible.map((dress, i) => (
          <DressCard key={dress.code} dress={dress} index={i} onOpen={() => setOpenCode(dress.code)} />
        ))}
      </ul>

      {list.length > limit ? (
        <div className="mt-10 flex justify-center sm:mt-14">
          <button
            type="button"
            onClick={() => setLimit((l) => l + PAGE_SIZE)}
            className="press inline-flex h-12 items-center gap-2 rounded-full border border-muted/70 bg-white px-7 text-[0.95rem] font-semibold text-ink hover:border-primary hover:text-primary"
          >
            Xem thêm mẫu
            <span className="text-muted">({list.length - limit})</span>
          </button>
        </div>
      ) : null}

      {openDress ? <Lightbox dress={openDress} onClose={closeLightbox} /> : null}
    </>
  )
}
