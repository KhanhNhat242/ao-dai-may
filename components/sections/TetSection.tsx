import Image, { type StaticImageData } from 'next/image'

import tetMain from '@/public/images/tet/tet-do-son-1.webp'
import tetSecond from '@/public/images/tet/tet-do-son-2.webp'
import tetMen from '@/public/images/tet/tet-nam-do.webp'
import { tetOffer } from '@/data/offers'
import { revealDelay, sectionPadding } from '@/lib/reveal'
import { noOrphan } from '@/lib/typography'

import { BookingButton } from '../BookingButton'
import { CloudEdge } from '../Decor'
import { ChevronRightIcon } from '../icons'

type Model = {
  src: StaticImageData
  alt: string
  /** chiều cao khung so với vùng ảnh, ảnh giữa cao nhất */
  height: string
  /** độ rộng khung tương đối (flex-grow) */
  width: string
  /** điểm neo ảnh theo vị trí mặt chủ thể trong ảnh gốc, để khung vòm hẹp không cắt mặt */
  position: string
  delay: number
}

// Thứ tự trái → phải: ảnh giữa là nhân vật chính, cao nhất
const MODELS: Model[] = [
  {
    src: tetSecond,
    alt: 'Mẫu nữ mặc áo dài đỏ dạo phố ngày Tết',
    height: 'h-[84%]',
    width: 'flex-1',
    // mặt ở ~38% chiều ngang ảnh gốc
    position: 'object-[30%_40%]',
    delay: 120,
  },
  {
    src: tetMain,
    alt: 'Mẫu nữ mặc cổ phục đỏ son ngồi bên chum gốm ngày Tết',
    height: 'h-full',
    width: 'flex-[1.3]',
    // mặt ở ~67% chiều ngang ảnh gốc (người mẫu tựa tường lệch phải)
    position: 'object-[82%_40%]',
    delay: 0,
  },
  {
    src: tetMen,
    alt: 'Mẫu nam mặc áo dài gấm đỏ ngày Tết',
    height: 'h-[76%]',
    width: 'flex-1',
    position: 'object-[50%_20%]',
    delay: 220,
  },
]

/** Góc trang trí của khung tiêu đề (chỉ là đường kẻ vàng, không mang chữ) */
const FRAME_CORNERS = ['-top-1.5 -left-1.5', '-top-1.5 -right-1.5', '-bottom-1.5 -left-1.5', '-bottom-1.5 -right-1.5']

/**
 * Ưu đãi Tết kiểu banner (REQUIREMENTS 7.3 — v1.9):
 * nhãn treo mép trên | khung tiêu đề + dòng ưu đãi lớn bên trái | 3 ảnh mẫu đứng sát đáy bên phải | nút góc dưới phải.
 * Không ghi ngày áp dụng / giá (Q6).
 */
export function TetSection() {
  return (
    <section id="uu-dai-tet" aria-labelledby="tet-title" className="section-y relative bg-mist" style={sectionPadding(60, 96)}>
      <CloudEdge className="text-mist" />

      <div className="container-site">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-linear-to-br from-cream-warm via-gold-50/70 to-gold-50 shadow-soft lg:grid lg:min-h-[clamp(32rem,40vw,44rem)] lg:grid-cols-12">

          {/* Chữ: khung tiêu đề + ưu đãi + nút */}
          <div className="flex flex-col items-center px-5 pt-8 text-center sm:px-10 lg:col-span-5 lg:justify-center lg:py-[clamp(4.5rem,6vw,6rem)] lg:pr-0 lg:pl-[clamp(2.5rem,4vw,4.5rem)]">
            {/* Khung tiêu đề viền vàng đôi, có góc trang trí */}
            <div data-reveal="up" className="relative w-full max-w-[26rem] border border-gold p-1.5">
              {FRAME_CORNERS.map((pos) => (
                <span key={pos} aria-hidden className={`absolute size-3 border-2 border-gold bg-gold-50 ${pos}`} />
              ))}
              <div className="border border-gold/70 bg-cream/70 px-5 py-5 sm:px-8 sm:py-6">
                <h2
                  id="tet-title"
                  className="font-display text-[clamp(2rem,1.5rem+2vw,3.2rem)] leading-[1.05] font-semibold tracking-[0.03em] text-ink uppercase"
                >
                  {noOrphan('Thuê áo dài đón Tết')}
                </h2>
              </div>
            </div>

            {/* Dòng ưu đãi lớn: "Thuê 7 ngày / chỉ tính" + "1 ngày" */}
            <p
              data-reveal="up"
              style={revealDelay(80)}
              className="mt-6 flex items-center justify-center gap-[clamp(0.6rem,1.2vw,1.25rem)] text-son"
            >
              <span className="flex flex-col text-right text-[clamp(1.35rem,1rem+1.3vw,2.2rem)] leading-[1.05] font-bold uppercase">
                <span>Thuê 7&nbsp;ngày</span> <span>chỉ tính</span>
              </span>{' '}
              <span className="font-display text-[clamp(6.5rem,4rem+8vw,11rem)] leading-[0.8] font-semibold tabular-nums">1</span>{' '}
              <em className="self-end pb-[0.2em] font-display text-[clamp(2.2rem,1.5rem+2.4vw,3.6rem)] leading-none font-medium">
                ngày
              </em>
            </p>

            <p
              data-reveal="up"
              style={revealDelay(140)}
              className="mt-6 max-w-sm text-[1.05rem] leading-relaxed text-ink/85"
            >
              {noOrphan('Chọn mẫu ưng ý, hẹn ngày nhận đồ rồi mặc trọn 7 ngày Tết.')}
            </p>

            {/* Nút: mobile nằm dưới chữ, desktop ghim góc dưới phải banner (như nút "Mua ngay" của banner mẫu) */}
            <div
              data-reveal="up"
              style={revealDelay(200)}
              className="mt-7 w-full sm:w-auto lg:absolute lg:right-[clamp(1.5rem,2.5vw,2.75rem)] lg:bottom-[clamp(1.5rem,2.5vw,2.75rem)] lg:z-20 lg:mt-0"
            >
              <BookingButton
                code={tetOffer.code}
                className="press inline-flex h-14 w-full items-center justify-center gap-3 rounded-full border-2 border-white bg-son pr-2 pl-7 text-[1rem] font-bold tracking-[0.04em] text-white uppercase shadow-soft transition-colors hover:bg-son-dark sm:w-auto"
              >
                Giữ mẫu Tết ngay
                <span aria-hidden className="grid size-10 place-items-center rounded-full bg-white text-son">
                  <ChevronRightIcon className="size-5" />
                </span>
              </BookingButton>
            </div>
          </div>

          {/* Ảnh mẫu đứng sát đáy banner */}
          <div className="mt-8 flex h-[clamp(19rem,88vw,30rem)] items-end gap-2.5 px-4 sm:gap-4 sm:px-10 lg:col-span-7 lg:mt-0 lg:h-auto lg:gap-5 lg:pt-[clamp(4rem,5vw,5.5rem)] lg:pr-[clamp(6rem,11vw,13rem)] lg:pl-[clamp(1.5rem,3vw,3rem)]">
            {MODELS.map((model) => (
              <div
                key={model.alt}
                data-reveal="up"
                style={revealDelay(model.delay)}
                className={`hover-zoom relative overflow-hidden rounded-t-[999px] ${model.width} ${model.height}`}
              >
                <Image
                  src={model.src}
                  alt={model.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 16vw, 31vw"
                  className={`reveal-zoom object-cover ${model.position}`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
