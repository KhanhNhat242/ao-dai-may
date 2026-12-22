import { MobileContactBar } from '@/components/MobileContactBar'
import { RevealObserver } from '@/components/RevealObserver'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { BookingSection } from '@/components/sections/BookingSection'
import { CatalogSection } from '@/components/sections/CatalogSection'
import { ComboSection } from '@/components/sections/ComboSection'
import { CustomersSection } from '@/components/sections/CustomersSection'
import { FeedbackSection } from '@/components/sections/FeedbackSection'
import { HeroSection } from '@/components/sections/HeroSection'
import { MapSection } from '@/components/sections/MapSection'
import { TetSection } from '@/components/sections/TetSection'
import { UspBand } from '@/components/sections/UspBand'
import { siteConfig, trustStats } from '@/lib/site-config'

// JSON-LD chỉ gồm thông tin có thật trong REQUIREMENTS (rule R7) — chưa có địa chỉ chi tiết / giờ mở cửa.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ClothingStore',
  name: siteConfig.fullName,
  telephone: siteConfig.phone,
  hasMap: siteConfig.mapsHref,
  sameAs: [siteConfig.facebookHref],
  areaServed: siteConfig.area,
  address: { '@type': 'PostalAddress', addressLocality: 'Biên Hòa', addressRegion: 'Đồng Nai', addressCountry: 'VN' },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5.0',
    reviewCount: trustStats.googleReviews,
    bestRating: '5',
  },
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <UspBand />
        <CatalogSection />
        <ComboSection />
        <TetSection />
        <CustomersSection />
        <FeedbackSection />
        <BookingSection />
        <MapSection />
      </main>
      <SiteFooter />
      <MobileContactBar />
      <RevealObserver />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
    </>
  )
}
