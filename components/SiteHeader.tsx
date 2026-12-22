'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

import logo from '@/public/images/brand/logo-may.webp'
import { navItems, siteConfig } from '@/lib/site-config'
import { useScrollLock } from '@/lib/use-scroll-lock'

import { CalendarIcon, ChatIcon, CloseIcon, MenuIcon, PhoneIcon } from './icons'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useScrollLock(open)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header
        className={`sticky top-0 z-50 h-(--header-h) transition-[background-color,box-shadow] duration-300 ${
          scrolled || open ? 'bg-cream/92 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md' : 'bg-cream'
        }`}
      >
        <div className="container-site flex h-full items-center justify-between gap-6">
          <a href="#top" className="flex shrink-0 items-center gap-3" aria-label={`${siteConfig.name} – về đầu trang`}>
            <Image
              src={logo}
              alt=""
              width={48}
              height={48}
              className="size-10 rounded-full shadow-[0_0_0_3px_var(--color-cloud-50)] lg:size-12"
              preload
            />
            <span className="leading-none">
              <span className="block font-display text-[1.45rem] font-semibold tracking-wide text-ink lg:text-[1.6rem]">
                {siteConfig.name}
              </span>
              <span className="mt-1 block text-[0.75rem] font-medium tracking-[0.16em] text-muted uppercase">
                Biên Hòa · Đồng Nai
              </span>
            </span>
          </a>

          <nav aria-label="Menu chính" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group relative rounded-full px-4 py-2 text-[0.94rem] font-medium text-ink/80 transition-colors hover:text-primary"
                  >
                    {item.label}
                    <span className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={siteConfig.phoneHref}
              className="hidden items-center gap-2 rounded-full px-3 py-2 text-[0.92rem] font-semibold text-primary transition-colors hover:bg-cloud-50 xl:inline-flex"
            >
              <PhoneIcon className="size-4" />
              {siteConfig.phoneDisplay}
            </a>
            <a
              href="#dat-lich"
              className="hidden items-center gap-2 rounded-full bg-primary px-5 py-3 text-[0.92rem] font-semibold text-white transition-colors hover:bg-primary-dark sm:inline-flex"
            >
              <CalendarIcon className="size-4" />
              Đặt lịch thử đồ
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Đóng menu' : 'Mở menu'}
              className="inline-flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-cloud-50 lg:hidden"
            >
              {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Menu mobile: đặt NGOÀI <header>. Header có backdrop-blur khi mở menu, mà backdrop-filter biến header
          thành khung tham chiếu của phần tử fixed bên trong → menu chỉ cao bằng header, nền trong suốt. */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 top-(--header-h) bottom-0 z-40 bg-cream transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <nav
          aria-label="Menu mobile"
          className="container-site flex h-full flex-col pt-6 pb-[calc(var(--mobile-bar-h)+1.5rem)]"
        >
          <ul className="divide-y divide-line border-y border-line">
            {navItems.map((item, i) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-5 font-display text-[1.9rem] font-semibold text-ink"
                >
                  {item.label}
                  <span className="text-sm font-medium text-muted">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-auto grid grid-cols-2 gap-3">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/30 py-3.5 font-semibold text-primary"
            >
              <PhoneIcon className="size-4" /> Gọi ngay
            </a>
            <a
              href={siteConfig.zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary py-3.5 font-semibold text-white"
            >
              <ChatIcon className="size-4" /> Nhắn Zalo
            </a>
          </div>
        </nav>
      </div>
    </>
  )
}
