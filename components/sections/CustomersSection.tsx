import Image from 'next/image'

import { customerPhotos } from '@/data/testimonials'
import { revealDelay, sectionPadding } from '@/lib/reveal'
import { siteConfig, trustStats } from '@/lib/site-config'

import { CloudEdge } from '../Decor'
import { ArrowRightIcon, FacebookIcon, StarIcon } from '../icons'
import { SectionHeading } from '../SectionHeading'

const [k01, k02, k03, k04, k05] = customerPhotos

// Editorial Grid: mobile lưới 2 cột; desktop 4 cột × 2 hàng, ảnh dọc ở 2 bên, ảnh ngang ở giữa
const TILES = [
  { photo: k01, caption: 'Lễ gia tiên · áo dài hồng phấn', cls: 'row-span-2 lg:col-start-1 lg:row-start-1', pos: 'object-[50%_30%]' },
  { photo: k03, caption: 'Dạo phố · áo dài cách tân', cls: 'row-span-2 lg:col-start-4 lg:row-start-1', pos: 'object-[50%_35%]' },
  { photo: k02, caption: 'Cô dâu & nhóm bê quả', cls: 'col-span-2 lg:col-start-2 lg:row-start-1', pos: 'object-center' },
  { photo: k04, caption: 'Ảnh cưới · áo tấc kem', cls: 'row-span-2 lg:row-span-1 lg:col-start-2 lg:row-start-2', pos: 'object-[50%_25%]' },
  { photo: k05, caption: 'Chụp ảnh đôi', cls: 'row-span-2 lg:row-span-1 lg:col-start-3 lg:row-start-2', pos: 'object-[50%_40%]' },
]

const linkCls =
  'group inline-flex min-h-11 items-center gap-2 text-[0.95rem] text-muted transition-colors hover:text-primary'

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
        <SectionHeading
          id="customers-title"
          title="Ảnh thật khách mặc đồ của Mây"
          description="Khoảnh khắc khách diện áo dài của Mây trong ngày cưới, ngày Tết và những buổi chụp ảnh."
        >
          {/* Số liệu đánh giá thật (A14) — bấm để đọc đánh giá gốc */}
          <p data-reveal="up" style={revealDelay(140)} className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-1">
            <a href={siteConfig.mapsHref} target="_blank" rel="noopener noreferrer" className={linkCls}>
              <StarIcon aria-hidden className="size-4 text-primary" />
              <strong className="font-semibold text-ink">{trustStats.googleRating}</strong>
              <span className="sr-only">trên 5 sao,</span>
              {trustStats.googleReviews} đánh giá Google Maps
              <ArrowRightIcon aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href={siteConfig.facebookHref} target="_blank" rel="noopener noreferrer" className={linkCls}>
              <FacebookIcon aria-hidden className="size-4 text-primary" />
              <strong className="font-semibold text-ink">{trustStats.facebookRecommend}</strong>
              đề xuất · {trustStats.facebookReviews} đánh giá Facebook
              <ArrowRightIcon aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </p>
        </SectionHeading>

        <ul className="grid auto-rows-[clamp(9.5rem,24vw,14rem)] grid-cols-2 gap-3.5 sm:gap-4 lg:auto-rows-[clamp(13rem,17vw,21rem)] lg:grid-cols-4 lg:gap-5">
          {TILES.map(({ photo, caption, cls, pos }, i) => (
            <li
              key={photo.alt}
              data-reveal="up"
              style={revealDelay((i % 4) * 70)}
              className={`group relative overflow-hidden rounded-[1.1rem] bg-mist sm:rounded-[1.25rem] ${cls}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 46vw, 50vw"
                className={`object-cover transition-transform duration-700 group-hover:scale-[1.03] ${pos}`}
              />
              {/* Chú thích ảnh kiểu tạp chí */}
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/70 to-ink/0 px-3.5 pt-10 pb-3 text-[0.8rem] font-medium text-white sm:px-4 sm:text-[0.88rem]">
                {caption}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex justify-center sm:mt-12">
          <a
            href={siteConfig.facebookHref}
            target="_blank"
            rel="noopener noreferrer"
            className="press inline-flex h-12 items-center gap-2 rounded-full border border-muted/70 bg-white px-5 text-[0.88rem] font-semibold whitespace-nowrap text-ink transition-colors hover:border-primary hover:text-primary sm:px-7 sm:text-[0.95rem]"
          >
            <FacebookIcon className="size-[18px]" />
            Xem thêm ảnh khách trên Facebook
          </a>
        </div>
      </div>
    </section>
  )
}
