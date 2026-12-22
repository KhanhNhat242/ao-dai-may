import type { Metadata, Viewport } from 'next'
import { Be_Vietnam_Pro, Cormorant_Garamond } from 'next/font/google'
import './globals.css'
import { AntdRegistry } from '@ant-design/nextjs-registry'
import { Suspense } from 'react'

import { siteConfig } from '@/lib/site-config'

// Font bắt buộc có subset tiếng Việt (rule R5)
const bodyFont = Be_Vietnam_Pro({
  variable: '--font-body',
  subsets: ['latin', 'vietnamese'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
})

const headingFont = Cormorant_Garamond({
  variable: '--font-heading',
  subsets: ['latin', 'vietnamese'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Áo dài Mây – Cho thuê áo dài, Việt phục Biên Hòa',
  description:
    'Thuê áo dài Biên Hòa: hàng ngàn bộ áo dài cách tân, truyền thống, cổ phục cho nam và nữ, đủ size S–5XL. Combo cưới hỏi 2 triệu, thuê Tết 7 ngày tính 1 ngày.',
  applicationName: siteConfig.name,
  openGraph: {
    title: 'Áo dài Mây – Cho thuê áo dài, Việt phục Biên Hòa',
    description:
      'Hàng ngàn bộ áo dài & Việt phục, đủ size S–5XL. Combo cưới hỏi 2 triệu, thuê Tết 7 ngày tính 1 ngày.',
    locale: 'vi_VN',
    type: 'website',
    images: ['/images/hero/hero-ao-dai-xanh-may.webp'],
  },
}

export const viewport: Viewport = {
  themeColor: '#fffcf8',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="vi" className={`${bodyFont.variable} ${headingFont.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Suspense fallback={null}>
          <AntdRegistry>{children}</AntdRegistry>
        </Suspense>
      </body>
    </html>
  )
}
