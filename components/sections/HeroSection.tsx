import Image from 'next/image'

import heroMain from '@/public/images/hero/hero-ao-dai-xanh-may.webp'
import tt01Street from '@/public/images/truyen-thong/tt01-1.webp'
import tt01Full from '@/public/images/truyen-thong/tt01-2.webp'
import { revealDelay } from '@/lib/reveal'
import { siteConfig } from '@/lib/site-config'
import { noOrphan } from '@/lib/typography'

import { HeroPointerParallax } from '../HeroPointerParallax'
import { CalendarIcon } from '../icons'
import { ShinyText } from '../ui/shiny-text'
import { WarpText } from '../ui/warp-text'

// "áo dài" luôn đi liền một dòng (NBSP), không tách "áo / dài"
const TITLE = 'Hàng ngàn bộ áo\u00A0dài & Việt phục'
const LEAD = 'Áo dài cách tân, truyền thống, cổ phục cho nam và nữ. Chụp Tết, đi tiệc hay cưới hỏi đều có mẫu.'
const FEATURED = { code: 'TT01', name: 'Áo dài lụa xanh mây' }

/**
 * Hero kiểu trang lookbook (Editorial):
 * - Desktop: ảnh toàn thân tràn mép trái | panel phải có ảnh nền mờ, ảnh đóng khung + chú thích mẫu,
 *   tiêu đề lớn, chữ dọc và ảnh nhỏ — cả 3 ảnh cùng mẫu TT01.
 * - Mobile: ảnh tràn viền phía trên, chữ nằm trên lớp phủ kem phía dưới.
 * Chiều cao (desktop, v1.14): vừa 1 màn hình nhưng tối đa 48rem (rem tự giãn theo chiều rộng > 1600px),
 *   để màn hình cao/lớn không bị thừa khoảng trống quanh nội dung.
 * Chuyển động (desktop, REQUIREMENTS 7.3 — v1.12): ảnh toàn thân dịch nhẹ theo con trỏ trong khung đứng yên;
 * ảnh đóng khung và ảnh nhỏ nổi bồng bềnh. Tắt hết khi bật giảm chuyển động.
 */
export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[max(34rem,calc(100svh-var(--header-h)-var(--mobile-bar-h)))] flex-col overflow-hidden bg-cream lg:grid lg:min-h-[max(38rem,min(calc(100svh-var(--header-h)),48rem))] lg:grid-cols-12"
    >
      {/* ===== Mobile / tablet: ảnh nền tràn viền + lớp phủ kem ===== */}
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[70%] md:h-[74%] lg:hidden">
        <Image
          src={heroMain}
          alt=""
          fill
          preload
          placeholder="blur"
          sizes="100vw"
          className="object-cover object-[50%_62%] md:object-[50%_40%]"
        />
      </div>
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-[64%] bg-linear-to-t from-cream from-50% via-cream/80 via-72% to-cream/0 lg:hidden"
      />

      {/* ===== Desktop: ảnh toàn thân tràn mép trái ===== */}
      <div className="relative hidden overflow-hidden lg:col-span-4 lg:block">
        <div className="hero-follow absolute inset-0">
          <Image
            src={tt01Full}
            alt={`Mẫu nữ mặc ${FEATURED.name.toLowerCase()} dáng dài chấm đất trên phố`}
            fill
            loading="eager"
            placeholder="blur"
            sizes="36vw"
            className="object-cover object-[50%_35%]"
          />
        </div>
      </div>

      {/* ===== Panel nội dung ===== */}
      <div className="relative flex flex-1 lg:col-span-8 lg:bg-mist">
        {/* Ảnh nền mờ (desktop) */}
        <div aria-hidden className="absolute inset-0 hidden overflow-hidden lg:block">
          <Image
            src={heroMain}
            alt=""
            fill
            sizes="66vw"
            className="scale-110 object-cover object-[50%_22%] opacity-[0.1]"
          />
        </div>

        <div
          className="relative flex w-full flex-col justify-end pt-[clamp(1.5rem,4svh,3rem)] pb-12 pl-[clamp(1.25rem,4vw,4rem)] pr-[clamp(1.25rem,4vw,4rem)] lg:grid lg:content-center lg:items-center lg:gap-x-[clamp(1.5rem,2.6vw,3rem)] lg:py-[min(4rem,6svh)] lg:pl-[clamp(2rem,3.4vw,4rem)] lg:[grid-template-areas:'frame_text'] lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] xl:[grid-template-areas:'frame_text_small'] xl:grid-cols-[minmax(0,0.78fr)_minmax(0,1.2fr)_minmax(0,0.5fr)]"
        >
          {/* Ảnh đóng khung (desktop) */}
          <div data-reveal="up" className="relative hidden h-[clamp(20rem,52svh,34rem)] lg:block lg:[grid-area:frame]">
            <div className="float-bob relative h-full overflow-hidden shadow-soft">
              <Image
                src={heroMain}
                alt={`Mẫu nữ mặc ${FEATURED.name.toLowerCase()} đứng trước cửa kính ngập nắng`}
                fill
                placeholder="blur"
                sizes="(min-width: 1280px) 18vw, 22vw"
                className="reveal-zoom object-cover object-[50%_20%]"
              />
            </div>
          </div>

          {/* Tiêu đề + lời dẫn + nút: 1 khối, căn giữa theo chiều dọc */}
          <div className="relative z-10 lg:[grid-area:text]">
            <h1
              id="hero-title"
              data-reveal="up"
              style={revealDelay(90)}
              className="font-display text-[clamp(2.4rem,1.6rem+3.2vw,3.4rem)] leading-[1.02] font-semibold tracking-[-0.01em] text-ink [@media(max-height:700px)]:text-[2.3rem] lg:text-[clamp(2.5rem,0.9rem+2.7vw,4.1rem)] lg:leading-[1.1] lg:tracking-[0.01em] lg:uppercase lg:[@media(max-height:780px)]:text-[clamp(2.2rem,0.8rem+2.3vw,3.3rem)]"
            >
              {/* Chữ cong theo con trỏ (WebGL, REQUIREMENTS 7.3 — v1.15); chữ thật vẫn nằm trong h1 */}
              <WarpText chromatic={0.35}>
                {noOrphan(TITLE)}
                <span className="mt-1 block font-medium tracking-normal text-primary normal-case italic lg:mt-0 lg:pl-[14%] lg:text-[1.15em]">
                  {noOrphan('đủ size S–5XL')}
                </span>
              </WarpText>
            </h1>

            <p
              data-reveal="up"
              style={revealDelay(180)}
              className="mt-5 max-w-[34rem] text-[1rem] leading-relaxed text-ink/80 [@media(max-height:700px)]:mt-3 sm:text-[1.08rem] lg:mt-6 lg:max-w-[30rem] lg:text-[1.05rem]"
            >
              {/* Vệt sáng màu primary chạy qua lời dẫn (REQUIREMENTS 7.3 — v1.15) */}
              {/* Chạy chậm, nghỉ giữa các lượt để nhẹ nhàng, không gây rối mắt */}
              <ShinyText speed={5} delay={2.5}>{noOrphan(LEAD)}</ShinyText>
            </p>

            <div data-reveal="up" style={revealDelay(270)} className="mt-7 grid grid-cols-[1.1fr_1fr] gap-3 sm:flex sm:flex-wrap sm:items-center lg:mt-6 lg:gap-x-5">
              <a
                href="#dat-lich"
                className="press inline-flex h-13 items-center justify-center gap-2 rounded-full bg-primary px-4 text-[0.95rem] font-semibold whitespace-nowrap text-white transition-colors hover:bg-primary-dark sm:px-7"
              >
                <CalendarIcon className="hidden size-[18px] sm:block" />
                Đặt lịch thử đồ
              </a>
              <a
                href="#bo-suu-tap"
                className="press inline-flex h-13 items-center justify-center gap-2 rounded-full border border-muted/70 bg-white px-4 text-[0.95rem] font-semibold whitespace-nowrap text-ink transition-colors hover:border-primary hover:text-primary sm:px-7 lg:h-11 lg:rounded-none lg:border-0 lg:bg-transparent lg:px-0 lg:underline lg:decoration-ink/30 lg:underline-offset-[6px] lg:hover:decoration-primary"
              >
                Xem bộ sưu tập
              </a>
            </div>
          </div>

          {/* Chữ dọc + ảnh nhỏ (màn rộng) */}
          <div
            data-reveal="up"
            style={revealDelay(300)}
            className="hidden items-start gap-3 xl:flex xl:[grid-area:small] xl:self-center"
          >
            <span
              aria-hidden
              className="text-[0.75rem] font-semibold tracking-[0.3em] text-ink/70 uppercase [text-orientation:upright] [writing-mode:vertical-rl]"
            >
              Biên Hòa
            </span>
            <div className="float-bob float-bob--late relative aspect-[3/5] flex-1 overflow-hidden shadow-soft-sm">
              <Image
                src={tt01Street}
                alt={`Mẫu nữ mặc ${FEATURED.name.toLowerCase()} trước dãy nhà kiến trúc trắng`}
                fill
                placeholder="blur"
                sizes="12vw"
                className="object-cover object-[50%_40%]"
              />
            </div>
          </div>

          <span className="sr-only">{siteConfig.fullName}</span>
          <HeroPointerParallax />
        </div>
      </div>
    </section>
  )
}
