import { revealDelay, sectionPadding } from '@/lib/reveal'
import { siteConfig, trustStats } from '@/lib/site-config'
import { noOrphan } from '@/lib/typography'

import { CloudEdge } from '../Decor'

type Stat = { value: string; srValue: string; label: string; href?: string }

// Số liệu đúng nguyên văn REQUIREMENTS mục 6 (rule R2). Hiển thị tĩnh, không đếm số.
const STATS: Stat[] = [
  {
    value: `${trustStats.googleRating}★`,
    srValue: `Đánh giá ${trustStats.googleRating} trên 5 sao`,
    label: `${trustStats.googleReviews} đánh giá Google Maps`,
    href: siteConfig.mapsHref,
  },
  {
    value: trustStats.facebookFollowers,
    srValue: `${trustStats.facebookFollowers} người`,
    label: 'người theo dõi Facebook',
    href: siteConfig.facebookHref,
  },
  {
    value: trustStats.facebookRecommend,
    srValue: `${trustStats.facebookRecommend} khách`,
    label: `đề xuất trên ${trustStats.facebookReviews} đánh giá Facebook`,
    href: siteConfig.facebookHref,
  },
  {
    value: siteConfig.sizeRange,
    srValue: `Size ${siteConfig.sizeRange}`,
    label: 'đủ size cho nam và nữ',
  },
]

function StatBody({ stat }: { stat: Stat }) {
  return (
    <>
      <span aria-hidden className="text-[clamp(1.75rem,1.3rem+1.6vw,2.6rem)] leading-none font-semibold tracking-[-0.02em] text-ink tabular-nums">
        {stat.value}
      </span>
      <span className="sr-only">{stat.srValue}</span>
      <span className="mt-2 text-[0.88rem] leading-snug text-muted sm:text-[0.95rem]">{noOrphan(stat.label)}</span>
    </>
  )
}

export function UspBand() {
  return (
    <section id="uy-tin" aria-label="Uy tín của Áo dài Mây" className="section-y relative bg-mist" style={sectionPadding(32, 44)}>
      <CloudEdge className="text-mist" />
      <div className="container-site">
        <ul className="grid grid-cols-2 gap-y-8 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <li
              key={s.label}
              data-reveal="up"
              style={revealDelay(i * 60)}
              className={`flex border-muted/25 px-4 lg:px-8 ${i % 2 === 1 ? 'border-l' : ''} ${i > 0 ? 'lg:border-l' : ''}`}
            >
              {s.href ? (
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col rounded-lg py-1 transition-colors hover:[&>span:last-child]:text-primary"
                >
                  <StatBody stat={s} />
                </a>
              ) : (
                <div className="flex flex-col py-1">
                  <StatBody stat={s} />
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
