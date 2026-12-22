import { sectionPadding } from '@/lib/reveal'

import { SectionHeading } from '../SectionHeading'
import { CatalogBrowser } from './CatalogBrowser'

export function CatalogSection() {
  return (
    <section
      id="bo-suu-tap"
      aria-labelledby="catalog-title"
      className="section-y relative bg-cream"
      style={sectionPadding(64, 104)}
    >
      <div className="container-site">
        <SectionHeading
          id="catalog-title"
          title="Bộ sưu tập áo dài cho thuê"
          description="Mỗi mẫu ghi rõ mã và size còn. Ưng mẫu nào, bấm đặt lịch để thử tại tiệm."
        />
        <CatalogBrowser />
      </div>
    </section>
  )
}
