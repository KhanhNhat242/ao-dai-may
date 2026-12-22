import Image from 'next/image'

import comboGroup from '@/public/images/combo/combo-be-qua.webp'
import comboCouple from '@/public/images/cuoi-hoi/ch02-1.webp'
import { weddingCombo } from '@/data/offers'
import { revealDelay, sectionPadding } from '@/lib/reveal'
import { siteConfig } from '@/lib/site-config'
import { noOrphan } from '@/lib/typography'

import { BookingButton } from '../BookingButton'
import { CloudEdge } from '../Decor'
import { CalendarIcon, GiftIcon, PhoneIcon } from '../icons'
import { SectionHeading } from '../SectionHeading'

const [bride, ...others] = weddingCombo.items

export function ComboSection() {
  return (
    <section
      id="combo-cuoi"
      aria-labelledby="combo-title"
      className="section-y relative bg-cream-warm"
      style={sectionPadding(60, 96)}
    >
      <CloudEdge className="text-cream-warm" />
      <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-[clamp(3rem,5vw,6rem)]">
        {/* Hình ảnh */}
        <div className="relative pb-8 sm:pb-10 lg:col-span-6 lg:pb-0 xl:col-span-7">
          <div data-reveal="left" className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] sm:rounded-[1.75rem]">
            <Image
              src={comboGroup}
              alt="Cô dâu áo dài đỏ cùng nhóm bê quả áo dài hồng trước phông cưới"
              fill
              placeholder="blur"
              sizes="(min-width: 1280px) 52vw, (min-width: 1024px) 46vw, 92vw"
              className="reveal-zoom object-cover"
            />
          </div>
          <div
            data-reveal="up"
            style={revealDelay(200)}
            className="absolute right-3 bottom-0 aspect-[3/4] w-[34%] overflow-hidden rounded-[1.1rem] ring-[6px] ring-cream-warm sm:right-6 sm:ring-8 lg:-right-6 lg:-bottom-10"
          >
            <Image
              src={comboCouple}
              alt="Cặp dâu rể mặc áo dài hồng phấn trong lễ gia tiên"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 16vw, 32vw"
              className="object-cover object-top"
            />
          </div>
        </div>

        {/* Nội dung */}
        <div className="relative lg:col-span-6 xl:col-span-5">
          <SectionHeading id="combo-title" align="left" tone="son" title="Trọn bộ áo dài cưới hỏi" accent="chỉ 2 triệu" />

          {/* Bento: thành phần combo — ô dâu rể lớn nhất; không chia tỉ lệ nam/nữ bê quả (A5) */}
          <ul aria-label="Combo gồm" className="grid grid-cols-2 gap-3 sm:gap-4">
            <li data-reveal="up" className="col-span-2 flex items-center gap-5 rounded-[1.25rem] bg-son p-5 text-white sm:p-6">
              <span className="text-[clamp(3rem,2.4rem+2.6vw,4.2rem)] leading-none font-semibold tracking-[-0.03em] tabular-nums">
                {bride.qty}
              </span>
              <span>
                <span className="block text-[1.1rem] font-semibold sm:text-[1.2rem]">{noOrphan(bride.text)}</span>
                <span className="mt-1 block text-[0.9rem] text-white/90">Cô dâu và chú rể</span>
              </span>
            </li>
            {others.map((item, i) => (
              <li
                key={item.text}
                data-reveal="up"
                style={revealDelay(60 + i * 60)}
                className="flex flex-col justify-between gap-3 rounded-[1.25rem] border border-son/20 bg-white p-4 sm:p-5"
              >
                <span className="text-[clamp(2.2rem,1.8rem+1.4vw,2.9rem)] leading-none font-semibold tracking-[-0.03em] text-son tabular-nums">
                  {item.qty}
                </span>
                <span className="text-[1rem] leading-snug font-medium text-ink">{noOrphan(item.text)}</span>
              </li>
            ))}
            <li
              data-reveal="up"
              style={revealDelay(180)}
              className="col-span-2 flex items-center gap-4 rounded-[1.25rem] bg-gold-50 p-4 sm:p-5"
            >
              <GiftIcon aria-hidden className="size-6 shrink-0 text-ink" />
              <span className="text-[1rem] leading-snug font-medium text-ink">{noOrphan(weddingCombo.gift)}</span>
            </li>
          </ul>

          <div data-reveal="up" style={revealDelay(120)} className="mt-6 grid gap-3 sm:mt-8 sm:flex sm:flex-wrap">
            <BookingButton
              code={weddingCombo.code}
              className="press inline-flex h-13 items-center justify-center gap-2 rounded-full bg-son px-7 text-[0.95rem] font-semibold text-white transition-colors hover:bg-son-dark"
            >
              <CalendarIcon className="size-[18px]" />
              Đặt lịch tư vấn combo
            </BookingButton>
            <a
              href={siteConfig.phoneHref}
              className="press inline-flex h-13 items-center justify-center gap-2 rounded-full border border-son/40 bg-white px-7 text-[0.95rem] font-semibold whitespace-nowrap text-son transition-colors hover:border-son"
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
