import Image from 'next/image'

import { OFFER_CODES } from '@/data/offers'
import { customerPhotos } from '@/data/testimonials'
import { revealDelay, sectionPadding } from '@/lib/reveal'
import { siteConfig, trustStats } from '@/lib/site-config'
import { noOrphan } from '@/lib/typography'

import { BookingButton } from '../BookingButton'
import { CloudEdge } from '../Decor'
import { ArrowUpRightIcon, CalendarIcon, StarIcon } from '../icons'

const [k01, k02, k03, k04, k05, k08, k06, k07, k09] = customerPhotos

/**
 * Editorial Grid / Magazine (REQUIREMENTS 7.3, 7.5 — v1.10).
 * Desktop: lưới 5 cột × 20 hàng, không để ô trống: chữ chiếm góc trên trái (cột 1–2),
 * cột 3–5 phủ từ mép trên, chỗ tách ảnh lệch nhau tạo nhịp so le; danh sách đánh giá chen giữa cột 4. Mobile: chữ ở trên, ảnh xếp 2 cột so le.
 * `slot`: vị trí trên lưới desktop. `shape`: tỉ lệ khung trên mobile.
 */
const TILES = [
  // Cột 1: dưới khối chữ
  { photo: k05, caption: 'Chụp ảnh đôi', slot: 'lg:col-start-1 lg:row-start-10 lg:row-span-11', shape: 'aspect-[3/5]', pos: 'object-[50%_40%]' },
  // Cột 2: dưới khối chữ
  { photo: k01, caption: 'Lễ gia tiên · áo dài hồng phấn', slot: 'lg:col-start-2 lg:row-start-10 lg:row-span-5', shape: 'aspect-square', pos: 'object-[50%_20%]' },
  { photo: k02, caption: 'Cô dâu & nhóm bê quả', slot: 'lg:col-start-2 lg:row-start-15 lg:row-span-6', shape: 'aspect-[4/3]', pos: 'object-center' },
  // Cột 3–5: bắt đầu sát mép trên, chỗ tách ảnh lệch nhau để giữ nhịp so le
  { photo: k07, caption: 'Áo dài hồng & xanh ngọc', slot: 'lg:col-start-3 lg:row-start-1 lg:row-span-8', shape: 'aspect-[3/4]', pos: 'object-[50%_30%]' },
  { photo: k04, caption: 'Ảnh cưới · áo tấc kem', slot: 'lg:col-start-3 lg:row-start-9 lg:row-span-12', shape: 'aspect-[3/4]', pos: 'object-[50%_25%]' },
  { photo: k08, caption: 'Nhóm bê quả nhà trai', slot: 'lg:col-start-4 lg:row-start-1 lg:row-span-6', shape: 'aspect-[4/3]', pos: 'object-center' },
  { photo: k03, caption: 'Dạo phố · áo dài cách tân', slot: 'lg:col-start-4 lg:row-start-11 lg:row-span-10', shape: 'aspect-[3/4]', pos: 'object-[50%_30%]' },
  { photo: k09, caption: 'Cô dâu áo đỏ & bê quả', slot: 'lg:col-start-5 lg:row-start-1 lg:row-span-7', shape: 'aspect-[4/3]', pos: 'object-[52%_35%]' },
  { photo: k06, caption: 'Áo tấc kem · nhà gỗ cổ', slot: 'lg:col-start-5 lg:row-start-8 lg:row-span-13', shape: 'aspect-[3/4]', pos: 'object-[50%_75%]' },
]

const linkCls =
  'group inline-flex min-h-11 items-center gap-2.5 text-[1rem] leading-snug text-ink transition-colors hover:text-primary'

export function CustomersSection() {
  return (
    <section
      id="khach-hang"
      aria-labelledby="customers-title"
      className="section-y relative bg-cream"
      style={sectionPadding(64, 104)}
    >
      <CloudEdge className="text-cream" />
      <div className="container-site">
        <div className="lg:grid lg:h-[clamp(38rem,60vw,66rem)] lg:grid-cols-5 lg:grid-rows-[repeat(20,minmax(0,1fr))] lg:gap-[clamp(0.875rem,1.3vw,1.5rem)]">
          {/* Chữ: góc trên trái, chiếm 2 cột */}
          <div className="lg:col-span-2 lg:col-start-1 lg:row-span-9 lg:row-start-1 lg:self-center">
            <h2
              id="customers-title"
              data-reveal="up"
              className="font-display text-[clamp(2.1rem,1rem+1.9vw,3.6rem)] leading-[1.05] font-semibold text-ink"
            >
              {noOrphan('Ảnh thật khách mặc đồ của Mây')}
            </h2>
            <p
              data-reveal="up"
              style={revealDelay(80)}
              className="mt-4 max-w-md text-[1rem] leading-relaxed text-muted sm:text-[1.05rem]"
            >
              {noOrphan('Khoảnh khắc khách diện áo dài của Mây trong ngày cưới, ngày Tết và những buổi chụp ảnh.')}
            </p>
          </div>

          {/* Đánh giá thật (A14), mỗi số liệu một lần, bấm để đọc đánh giá gốc */}
          <ul
            data-reveal="up"
            style={revealDelay(180)}
            className="mt-6 grid gap-1 lg:col-start-4 lg:row-span-4 lg:row-start-7 lg:mt-0 lg:self-center"
          >
            <li>
              <a href={siteConfig.mapsHref} target="_blank" rel="noopener noreferrer" className={linkCls}>
                <ArrowUpRightIcon aria-hidden className="size-[18px] shrink-0 text-primary" />
                <span>
                  <strong className="font-semibold">{trustStats.googleRating}</strong>
                  <StarIcon aria-hidden className="mx-0.5 inline size-3.5 -translate-y-px text-primary" />
                  <span className="sr-only">trên 5 sao,</span> {trustStats.googleReviews}&nbsp;đánh giá Google
                </span>
              </a>
            </li>
            <li>
              <a href={siteConfig.facebookHref} target="_blank" rel="noopener noreferrer" className={linkCls}>
                <ArrowUpRightIcon aria-hidden className="size-[18px] shrink-0 text-primary" />
                <span>
                  <strong className="font-semibold">{trustStats.facebookRecommend}</strong> đề xuất ·{' '}
                  {trustStats.facebookReviews}&nbsp;đánh giá
                </span>
              </a>
            </li>
            <li>
              <a href={siteConfig.facebookHref} target="_blank" rel="noopener noreferrer" className={linkCls}>
                <ArrowUpRightIcon aria-hidden className="size-[18px] shrink-0 text-primary" />
                <span>Album mới trên Facebook</span>
              </a>
            </li>
          </ul>

          {/* Ảnh khách: mobile 2 cột so le, desktop là ô trên lưới cha */}
          <ul role="list" className="mt-10 columns-2 gap-3 sm:gap-4 lg:contents">
            {TILES.map(({ photo, caption, slot, shape, pos }, i) => (
              <li
                key={photo.alt}
                data-reveal="up"
                style={revealDelay((i % 3) * 70)}
                className={`hover-zoom relative mb-3 break-inside-avoid overflow-hidden rounded-[1.1rem] bg-mist sm:mb-4 lg:mb-0 lg:aspect-auto lg:rounded-[1.25rem] ${shape} ${slot}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 20vw, 48vw"
                  className={`object-cover ${pos}`}
                />
                {/* Chú thích ảnh kiểu tạp chí */}
                <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/70 to-ink/0 px-3 pt-8 pb-2.5 text-[0.8rem] font-medium text-white sm:px-4 sm:text-[0.85rem]">
                  {caption}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
