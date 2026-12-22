import { revealDelay, sectionPadding } from '@/lib/reveal'
import { siteConfig } from '@/lib/site-config'
import { noOrphan } from '@/lib/typography'

import { CloudEdge } from '../Decor'
import { ArrowRightIcon, ChatIcon, PhoneIcon, PinIcon } from '../icons'
import { SectionHeading } from '../SectionHeading'

export function MapSection() {
  return (
    <section id="ban-do" aria-labelledby="map-title" className="section-y relative bg-cream" style={sectionPadding(56, 88)}>
      <CloudEdge className="text-cream" />
      <div className="container-site grid items-stretch gap-8 lg:grid-cols-12 lg:gap-[clamp(2.5rem,4vw,5rem)]">
        <div className="flex flex-col lg:col-span-4">
          <SectionHeading id="map-title" align="left" title={'Đường đến tiệm\u00A0Mây ở Biên Hòa'} />

          <div data-reveal="up" className="space-y-5">
            <div className="flex gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-cloud-50 text-primary">
                <PinIcon className="size-5" />
              </span>
              <div>
                <p className="font-semibold text-ink">{siteConfig.area}</p>
                <p className="mt-0.5 text-[0.92rem] leading-relaxed text-muted">
                  {noOrphan(`Thuận đường cho khách ${siteConfig.nearbyAreas.join(', ')} và lân cận.`)}
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-cloud-50 text-primary">
                <PhoneIcon className="size-5" />
              </span>
              <div>
                <a href={siteConfig.phoneHref} className="font-semibold whitespace-nowrap text-ink hover:text-primary">
                  {siteConfig.phoneDisplay}
                </a>
                <p className="mt-0.5 text-[0.92rem] text-muted">Gọi điện hoặc nhắn Zalo</p>
              </div>
            </div>
          </div>

          <div data-reveal="up" style={revealDelay(120)} className="mt-8 grid gap-3 sm:grid-cols-2 lg:mt-auto lg:grid-cols-1 lg:pt-8">
            <a
              href={siteConfig.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="press inline-flex h-13 items-center justify-center gap-2 rounded-full whitespace-nowrap bg-primary px-6 font-semibold text-white transition-colors hover:bg-primary-dark"
            >
              Chỉ đường
              <ArrowRightIcon className="size-[18px]" />
            </a>
            <a
              href={siteConfig.zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              className="press inline-flex h-13 items-center justify-center gap-2 rounded-full whitespace-nowrap border border-primary/30 px-6 font-semibold text-primary transition-colors hover:bg-cloud-50"
            >
              <ChatIcon className="size-[18px]" />
              Hỏi đường qua Zalo
            </a>
          </div>
        </div>

        <div
          data-reveal="up"
          style={revealDelay(100)}
          className="relative min-h-[22rem] overflow-hidden rounded-[1.6rem] border border-line bg-mist sm:min-h-[26rem] sm:rounded-[2rem] lg:col-span-8 lg:min-h-[30rem]"
        >
          <iframe
            title={`Bản đồ đường đến ${siteConfig.name}`}
            src={siteConfig.mapsEmbedSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}
