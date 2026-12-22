import { siteConfig } from '@/lib/site-config'

import { ChatIcon, PhoneIcon } from './icons'

/** Thanh Gọi + Zalo ghim dưới màn hình trên mobile/tablet (REQUIREMENTS 7.3) */
export function MobileContactBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden">
      <div className="container-site flex h-(--mobile-bar-h) items-center gap-3">
        <a
          href={siteConfig.phoneHref}
          className="press flex h-12 flex-[1.35] items-center justify-center gap-2 rounded-full bg-primary text-[0.95rem] font-semibold text-white shadow-card active:bg-primary-dark"
        >
          <PhoneIcon className="size-[18px]" />
          Gọi {siteConfig.phoneDisplay}
        </a>
        <a
          href={siteConfig.zaloHref}
          target="_blank"
          rel="noopener noreferrer"
          className="press flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-primary/35 bg-white text-[0.95rem] font-semibold text-primary active:bg-cloud-50"
        >
          <ChatIcon className="size-[18px]" />
          Zalo
        </a>
      </div>
    </div>
  )
}
