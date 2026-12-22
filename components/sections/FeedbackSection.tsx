import { customerQuotes } from '@/data/testimonials'
import { revealDelay, sectionPadding } from '@/lib/reveal'
import { siteConfig } from '@/lib/site-config'
import { noOrphan } from '@/lib/typography'

import { FeedbackMarquee } from '../FeedbackMarquee'

/**
 * Khách nói về Mây (REQUIREMENTS 7.3 — 6b, v1.11): ngay dưới khối Ảnh khách, cùng nền cream nên không có mép mây
 * và không có padding trên. Lời đề xuất thật trên Facebook, giữ nguyên văn (A14).
 */
export function FeedbackSection() {
  if (customerQuotes.length === 0) return null

  return (
    <section
      id="cam-nhan"
      aria-labelledby="feedback-title"
      className="section-y relative overflow-hidden bg-cream pt-0!"
      style={sectionPadding(64, 104)}
    >
      {/* Hình tròn lớn phía sau dải thẻ (tĩnh, chỉ trang trí) */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-[58%] -right-[clamp(8rem,12vw,14rem)] size-[clamp(26rem,52vw,52rem)] -translate-y-1/2 rounded-full bg-cloud-50 lg:top-1/2"
      />

      <div className="container-site relative">
        <FeedbackMarquee quotes={customerQuotes} reviewsHref={siteConfig.facebookReviewsHref}>
          <h2
            id="feedback-title"
            data-reveal="up"
            className="font-display text-[clamp(2.1rem,1.5rem+2.4vw,3.6rem)] leading-[1.08] font-semibold text-ink"
          >
            {noOrphan('Khách nói gì về Mây')}
          </h2>
          <p
            data-reveal="up"
            style={revealDelay(80)}
            className="mt-4 max-w-sm text-[1rem] leading-relaxed text-muted sm:text-[1.05rem]"
          >
            {noOrphan('Lời đề xuất khách để lại trên Facebook của tiệm, giữ nguyên câu chữ.')}
          </p>
        </FeedbackMarquee>
      </div>
    </section>
  )
}
