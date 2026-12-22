import Image from 'next/image'

import logo from '@/public/images/brand/logo-may.webp'
import { sectionPadding } from '@/lib/reveal'
import { navItems, siteConfig } from '@/lib/site-config'
import { noOrphan } from '@/lib/typography'

import { CloudEdge } from './Decor'
import { ChatIcon, FacebookIcon, PhoneIcon, PinIcon } from './icons'

const ABOUT = `${siteConfig.name} cho thuê áo dài cách tân, truyền thống, cổ phục cho nam và nữ, đủ size S–5XL tại Biên Hòa, Đồng Nai. Gọi hoặc nhắn Zalo ${siteConfig.phoneDisplay} để được tư vấn.`

export function SiteFooter() {
  const year = 2026
  return (
    <footer
      className="section-y relative bg-primary text-white"
      style={sectionPadding(44, 56)}
    >
      <CloudEdge className="text-primary" />
      <div className="container-site pb-(--mobile-bar-h)">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-6 lg:col-span-5">
            <div className="flex items-center gap-4">
              <Image src={logo} alt={siteConfig.name} width={72} height={72} className="size-16 rounded-full ring-2 ring-white/25 lg:size-18" />
              <div>
                <p className="font-display text-[1.9rem] leading-none font-semibold">{siteConfig.name}</p>
                <p className="mt-1.5 text-[0.75rem] font-medium tracking-[0.16em] text-white/80 uppercase">{siteConfig.tagline}</p>
              </div>
            </div>
            <p className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-white/80">{noOrphan(ABOUT)}</p>
          </div>

          <nav aria-label="Liên kết cuối trang" className="md:col-span-3 lg:col-span-3 lg:col-start-7">
            <p className="text-[0.75rem] font-semibold tracking-[0.2em] text-white/85 uppercase">Khám phá</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 md:grid-cols-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-[0.95rem] text-white/90 hover:text-white hover:underline">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3 lg:col-span-3">
            <p className="text-[0.75rem] font-semibold tracking-[0.2em] text-white/85 uppercase">Liên hệ</p>
            <ul className="mt-4 space-y-3 text-[0.95rem]">
              <li>
                <a href={siteConfig.phoneHref} className="inline-flex items-center gap-2.5 whitespace-nowrap text-white/90 hover:text-white">
                  <PhoneIcon className="size-4" /> {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={siteConfig.zaloHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-white/90 hover:text-white">
                  <ChatIcon className="size-4" /> Zalo
                </a>
              </li>
              <li>
                <a href={siteConfig.facebookHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-white/90 hover:text-white">
                  <FacebookIcon className="size-4" /> Facebook Page
                </a>
              </li>
              <li>
                <a href={siteConfig.mapsHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-white/90 hover:text-white">
                  <PinIcon className="size-4" /> {siteConfig.area}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 text-[0.82rem] text-white/85">
          © {year} {siteConfig.fullName}
        </div>
      </div>
    </footer>
  )
}
