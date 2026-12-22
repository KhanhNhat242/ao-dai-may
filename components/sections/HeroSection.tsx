import Image from 'next/image'

import heroMain from '@/public/images/hero/hero-ao-dai-xanh-may.webp'
import heroSecond from '@/public/images/hero/hero-viet-phuc-tim-khoi.webp'
import { revealDelay } from '@/lib/reveal'
import { siteConfig, trustStats } from '@/lib/site-config'
import { noOrphan } from '@/lib/typography'

import { BookingButton } from '../BookingButton'
import { CalendarIcon, StarIcon } from '../icons'

// "áo dài" luôn đi liền một dòng (NBSP), không tách "áo / dài"
const TITLE = 'Hàng ngàn bộ áo\u00A0dài & Việt phục'
const LEAD = 'Áo dài cách tân, truyền thống, cổ phục cho nam và nữ. Chụp Tết, đi tiệc hay cưới hỏi đều có mẫu.'

export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[max(34rem,calc(100svh-var(--header-h)-var(--mobile-bar-h)))] overflow-hidden bg-cream lg:min-h-[max(38rem,calc(100svh-var(--header-h)))]"
    >
      <div className="container-site grid w-full pt-[clamp(1.5rem,4svh,3rem)] pb-12 lg:relative lg:grid-cols-12 lg:items-center lg:gap-[clamp(2rem,4vw,5rem)] lg:py-[min(5.25rem,7.5svh)]">
        {/* ===== Nội dung chữ ===== */}
        <div className="relative z-10 flex flex-col justify-end self-stretch lg:col-span-6 lg:justify-center">
          <p data-reveal="up" className="mb-4 hidden text-[1rem] font-medium text-primary lg:block">
            {siteConfig.tagline}
          </p>

          <h1
            id="hero-title"
            data-reveal="up"
            style={revealDelay(90)}
            className="font-display text-[clamp(2.4rem,1.6rem+3.2vw,5rem)] leading-[1.02] [@media(max-height:700px)]:text-[2.3rem] lg:[@media(max-height:820px)]:text-[clamp(2.8rem,1.6rem+2.6vw,4rem)] font-semibold tracking-[-0.01em] text-ink"
          >
            {noOrphan(TITLE)}
            <span className="mt-1 block font-medium text-primary italic">{noOrphan('đủ size S–5XL')}</span>
          </h1>

          <p
            data-reveal="up"
            style={revealDelay(180)}
            className="mt-5 max-w-[34rem] text-[1rem] leading-relaxed [@media(max-height:700px)]:mt-3 text-ink/80 sm:text-[1.08rem] lg:mt-7 lg:text-[1.12rem]"
          >
            {noOrphan(LEAD)}
          </p>

          <div data-reveal="up" style={revealDelay(270)} className="mt-7 grid grid-cols-[1.1fr_1fr] gap-3 sm:flex sm:flex-wrap lg:mt-9">
            <a
              href="#dat-lich"
              className="press inline-flex h-13 items-center justify-center gap-2 rounded-full bg-primary px-4 text-[0.95rem] font-semibold whitespace-nowrap text-white transition-colors hover:bg-primary-dark sm:px-8"
            >
              <CalendarIcon className="hidden size-[18px] sm:block" />
              Đặt lịch thử đồ
            </a>
            <a
              href="#bo-suu-tap"
              className="press inline-flex h-13 items-center justify-center gap-2 rounded-full border border-muted/70 bg-white px-4 text-[0.95rem] font-semibold whitespace-nowrap text-ink transition-colors hover:border-primary hover:text-primary sm:px-8"
            >
              Xem bộ sưu tập
            </a>
          </div>

          {/* Một dòng uy tín, bấm mở Google Maps để đọc đánh giá thật */}
          <a
            href={siteConfig.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            data-reveal="up"
            style={revealDelay(360)}
            className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 text-[0.92rem] text-muted transition-colors hover:text-primary lg:mt-8"
          >
            <StarIcon aria-hidden className="size-4 text-primary" />
            <strong className="font-semibold text-ink">{trustStats.googleRating}</strong>
            <span className="sr-only">trên 5 sao,</span>
            <span>{trustStats.googleReviews} đánh giá trên Google Maps</span>
          </a>
        </div>

        {/* ===== Hình ảnh ===== */}
        <div className="absolute inset-0 -z-10 lg:relative lg:inset-auto lg:z-0 lg:col-span-6 lg:h-full lg:min-h-[32rem]">
          {/* Ảnh chính: mobile tràn viền phần trên, desktop là khung vòm bên phải */}
          <div className="absolute inset-x-0 top-0 h-[70%] overflow-hidden md:h-[74%] lg:inset-y-0 lg:right-0 lg:left-auto lg:h-auto lg:w-[62%] lg:rounded-t-[999px] lg:rounded-b-[1.5rem]">
            <Image
              src={heroMain}
              alt="Mẫu nữ mặc áo dài lụa xanh mây đứng trước cửa kính ngập nắng"
              fill
              preload
              placeholder="blur"
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="object-cover object-[50%_62%] md:object-[50%_40%] lg:object-[50%_18%]"
            />
          </div>
          {/* lớp phủ kem để chữ dễ đọc trên mobile */}
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-[64%] bg-linear-to-t from-cream from-50% via-cream/80 via-72% to-cream/0 lg:hidden"
          />

          {/* Ảnh phụ (desktop) + chú thích kiểu tạp chí */}
          <figure
            data-reveal="up"
            style={revealDelay(350)}
            className="absolute bottom-[8%] left-0 hidden w-[36%] lg:block"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.25rem] ring-[10px] ring-cream">
              <Image
                src={heroSecond}
                alt="Mẫu nữ mặc Việt phục tím khói phối khăn trắng dưới tán cây"
                fill
                placeholder="blur"
                sizes="22vw"
                className="reveal-zoom object-cover object-top"
              />
            </div>
            <figcaption className="mt-4 pl-1 text-[0.85rem] leading-snug text-muted">
              <span className="font-semibold text-ink">CP01</span> · Việt phục tím khói
            </figcaption>
          </figure>

          {/* Chú thích ảnh chính — bấm để đặt lịch thử đúng mẫu */}
          <BookingButton
            code="TT01"
            className="press absolute right-4 bottom-[5%] z-10 hidden min-h-11 items-center gap-2 rounded-full bg-white py-2 pr-4 pl-2 text-[0.85rem] font-semibold whitespace-nowrap text-ink shadow-soft-sm hover:text-primary xl:inline-flex"
          >
            <span className="rounded-full bg-primary px-2 py-0.5 text-[0.75rem] font-bold tracking-wider text-white">TT01</span>
            Áo dài lụa xanh mây · Thử mẫu này
          </BookingButton>

          <span className="sr-only">{siteConfig.fullName}</span>
        </div>
      </div>
    </section>
  )
}
