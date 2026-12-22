import Image from 'next/image'

import tetMain from '@/public/images/tet/tet-do-son-1.webp'
import tetSecond from '@/public/images/tet/tet-do-son-2.webp'
import tetMen from '@/public/images/tet/tet-nam-do.webp'
import { tetOffer } from '@/data/offers'
import { revealDelay, sectionPadding } from '@/lib/reveal'
import { noOrphan } from '@/lib/typography'

import { BookingButton } from '../BookingButton'
import { CloudEdge } from '../Decor'
import { CalendarIcon } from '../icons'
import { SectionHeading } from '../SectionHeading'


export function TetSection() {
  return (
    <section id="uu-dai-tet" aria-labelledby="tet-title" className="section-y relative bg-mist" style={sectionPadding(60, 96)}>
      <CloudEdge className="text-mist" />
      <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-[clamp(3rem,5vw,6rem)]">
        {/* Nội dung */}
        <div className="lg:col-span-5">
          <SectionHeading id="tet-title" align="left" tone="son" title="Áo dài Tết" accent="7 ngày tính 1 ngày" accentOnNewLine />

          {/* Phép tính 7 = 1 */}
          <div data-reveal="up" className="rounded-[1.25rem] bg-gold-50 px-5 py-6 sm:px-8">
            <div className="flex items-end justify-center gap-5 text-center sm:gap-8">
              <div>
                <p className="text-[clamp(3rem,2.4rem+2.6vw,4.4rem)] leading-none font-semibold tracking-[-0.03em] text-son tabular-nums">7</p>
                <p className="mt-2 text-[0.9rem] font-medium text-ink">ngày thuê</p>
              </div>
              <span aria-hidden className="pb-9 text-[2rem] leading-none text-ink">
                =
              </span>
              <div>
                <p className="text-[clamp(3rem,2.4rem+2.6vw,4.4rem)] leading-none font-semibold tracking-[-0.03em] text-son tabular-nums">1</p>
                <p className="mt-2 text-[0.9rem] font-medium text-ink">ngày tính tiền</p>
              </div>
            </div>
          </div>

          <p data-reveal="up" style={revealDelay(80)} className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-ink/85">
            <strong className="font-semibold text-ink">{tetOffer.note}.</strong> {noOrphan('Chọn mẫu ưng ý, hẹn ngày nhận đồ rồi mặc trọn 7 ngày Tết.')}
          </p>

          <div data-reveal="up" style={revealDelay(160)} className="mt-8">
            <BookingButton
              code={tetOffer.code}
              className="press inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-son px-8 text-[0.95rem] font-semibold text-white transition-colors hover:bg-son-dark sm:w-auto"
            >
              <CalendarIcon className="size-[18px]" />
              Giữ mẫu Tết ngay
            </BookingButton>
          </div>
        </div>

        {/* Hình ảnh */}
        <div className="grid h-[clamp(26rem,46vw,44rem)] grid-cols-[1.3fr_1fr] grid-rows-2 gap-3 sm:gap-4 lg:col-span-7 lg:gap-5">
          <div data-reveal="up" className="relative row-span-2 overflow-hidden rounded-t-[999px] rounded-b-[1.6rem]">
            <Image
              src={tetMain}
              alt="Mẫu nữ mặc cổ phục đỏ son ngồi bên chum gốm ngày Tết"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 32vw, 54vw"
              className="reveal-zoom object-cover object-top"
            />
          </div>
          <div data-reveal="up" style={revealDelay(140)} className="relative overflow-hidden rounded-[1.4rem]">
            <Image
              src={tetSecond}
              alt="Mẫu nữ mặc áo dài đỏ dạo phố ngày Tết"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 24vw, 40vw"
              className="reveal-zoom object-cover object-[50%_25%]"
            />
          </div>
          <div data-reveal="up" style={revealDelay(240)} className="relative overflow-hidden rounded-[1.4rem]">
            <Image
              src={tetMen}
              alt="Mẫu nam mặc áo dài gấm đỏ ngày Tết"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 24vw, 40vw"
              className="reveal-zoom object-cover object-[50%_20%]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
