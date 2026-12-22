import Image from 'next/image'

import brideClose from '@/public/images/cuoi-hoi/ch01-1.webp'
import brideSeated from '@/public/images/cuoi-hoi/ch01-2.webp'
import { weddingCombo } from '@/data/offers'
import { revealDelay } from '@/lib/reveal'
import { siteConfig } from '@/lib/site-config'
import { noOrphan } from '@/lib/typography'

import { BookingButton } from '../BookingButton'
import { CloudEdge } from '../Decor'
import { CalendarIcon, GiftIcon, PhoneIcon } from '../icons'

/**
 * Combo cưới hỏi kiểu banner ưu đãi (REQUIREMENTS 7.3 — v1.6):
 * ảnh toàn thân bên trái | tiêu đề, giá lớn, hộp thành phần combo | ảnh cận cảnh tràn mép phải.
 * Nửa dưới là "sàn" đỏ son (chỉ dùng trong khối Combo/Tết).
 */
export function ComboSection() {
  return (
    <section
      id="combo-cuoi"
      aria-labelledby="combo-title"
      className="relative scroll-mt-(--header-h) overflow-x-clip bg-cream-warm pt-[clamp(3.75rem,2.5rem+4vw,5rem)] lg:pt-0"
    >
      <CloudEdge className="text-cream-warm" />

      <div className="combo-banner">
        {/* Sàn đỏ son: phủ full chiều ngang, bắt đầu ngang nửa trên hộp giá */}
        <div aria-hidden className="cb-floor relative mt-[5.25rem] sm:mt-[5.5rem]">
          <div className="absolute inset-y-0 -inset-x-[50vw] border-t-[3px] border-son-dark bg-son" />
        </div>

        {/* Ảnh toàn thân: mobile ô 3:4, desktop đứng trên sàn */}
        <div data-reveal="left" className="cb-left relative z-10 lg:min-h-[40rem]">
          <div className="hover-zoom relative aspect-[3/4] overflow-hidden rounded-[1.1rem] shadow-soft lg:absolute lg:bottom-[clamp(2.5rem,4vw,4.5rem)] lg:left-1/2 lg:aspect-[2/3] lg:h-[82%] lg:max-w-[86%] lg:-translate-x-1/2 lg:rounded-[1.4rem]">
            <Image
              src={brideSeated}
              alt="Cô dâu mặc áo cưới Việt phục đỏ ngồi cầm quạt"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 24vw, 46vw"
              className="object-cover object-top"
            />
          </div>
        </div>

        {/* Ảnh cận cảnh: desktop phủ hết chiều cao, tràn mép phải */}
        <div data-reveal="up" style={revealDelay(120)} className="cb-right relative z-10">
          <div className="hover-zoom relative aspect-[3/4] overflow-hidden rounded-[1.1rem] lg:absolute lg:inset-0 lg:aspect-auto lg:rounded-none">
            <Image
              src={brideClose}
              alt="Cận cảnh cô dâu mặc áo cưới Việt phục đỏ trước cửa gỗ chạm"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 30vw, 46vw"
              className="object-cover object-[50%_18%]"
            />
          </div>
        </div>

        {/* Tiêu đề + giá */}
        <div className="cb-head relative z-10 pt-10 text-center lg:pt-[clamp(4.5rem,6vw,6.5rem)]">
          <h2
            id="combo-title"
            data-reveal="up"
            className="font-display text-[clamp(2.3rem,1.5rem+2.8vw,4.2rem)] leading-none font-semibold tracking-[0.04em] text-ink uppercase"
          >
            Combo cưới hỏi
          </h2>
          <p
            data-reveal="up"
            style={revealDelay(60)}
            className="mt-4 inline-flex rounded-full bg-ink px-5 py-2 text-[0.95rem] font-semibold text-white sm:text-[1rem]"
          >
            Dâu rể · Bà sui · Bê&nbsp;quả
          </p>
          <p
            data-reveal="up"
            style={revealDelay(120)}
            className="mt-3 flex items-center justify-center gap-[clamp(0.75rem,1.5vw,1.5rem)] text-son"
          >
            <span className="flex flex-col text-left text-[clamp(1.25rem,0.9rem+1.2vw,2rem)] leading-[1.05] font-semibold text-ink uppercase">
              <span>Trọn</span> <span>gói</span>
            </span>{' '}
            <span className="font-display text-[clamp(8.5rem,5rem+11vw,15rem)] leading-[0.8] font-semibold">
              {weddingCombo.price.split(' ')[0]}
            </span>{' '}
            <em className="self-start pt-[0.35em] font-display text-[clamp(2.2rem,1.4rem+2.6vw,3.8rem)] leading-none font-medium">
              {weddingCombo.price.split(' ').slice(1).join(' ')}
            </em>
          </p>
        </div>

        {/* Hộp thành phần combo trên sàn + quà tặng + nút */}
        <div className="cb-deal relative z-10 pt-4 pb-[clamp(3.75rem,2.5rem+4vw,6rem)] text-center">
          <div data-reveal="up" className="mx-auto w-full max-w-[34rem]">
            <p
              id="combo-items"
              className="mx-auto w-fit rounded-t-[0.9rem] bg-son-dark px-6 pt-2 pb-1 text-[0.9rem] font-semibold tracking-[0.12em] text-white uppercase"
            >
              Combo gồm
            </p>
            {/* Không chia tỉ lệ nam/nữ bê quả (A5) */}
            <ul
              aria-labelledby="combo-items"
              className="grid grid-cols-3 divide-x divide-white/30 rounded-[1.25rem] bg-son-dark py-5 text-white shadow-soft sm:py-6"
            >
              {weddingCombo.items.map((item) => (
                <li key={item.text} className="px-2 sm:px-4">
                  <span className="block font-display text-[clamp(2.6rem,2rem+2.2vw,3.6rem)] leading-none font-semibold tabular-nums">
                    {item.qty}
                  </span>
                  <span className="mt-2 block text-[1rem] leading-snug">{noOrphan(item.text)}</span>
                </li>
              ))}
            </ul>
          </div>

          <p
            data-reveal="up"
            style={revealDelay(80)}
            className="mx-auto mt-5 flex max-w-[34rem] items-start justify-center gap-2 text-[1rem] leading-snug text-white"
          >
            <GiftIcon aria-hidden className="mt-0.5 size-5 shrink-0" />
            <span>{noOrphan(weddingCombo.gift)}</span>
          </p>

          <div data-reveal="up" style={revealDelay(140)} className="mt-6 grid gap-3 sm:flex sm:flex-wrap sm:justify-center">
            <BookingButton
              code={weddingCombo.code}
              className="press inline-flex h-13 items-center justify-center gap-2 rounded-full bg-white px-7 text-[0.95rem] font-semibold text-son transition-colors hover:bg-cream-warm"
            >
              <CalendarIcon className="size-[18px]" />
              Đặt lịch tư vấn combo
            </BookingButton>
            <a
              href={siteConfig.phoneHref}
              className="press inline-flex h-13 items-center justify-center gap-2 rounded-full border border-white/70 px-7 text-[0.95rem] font-semibold whitespace-nowrap text-white transition-colors hover:border-white hover:bg-white/10"
            >
              <PhoneIcon className="size-[18px]" />
              Gọi {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
