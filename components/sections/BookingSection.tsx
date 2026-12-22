import Image from 'next/image'

import bookingImage from '@/public/images/truyen-thong/tt02-2.webp'
import { BOOKING_SECTION_ID } from '@/lib/booking-bus'
import { revealDelay, sectionPadding } from '@/lib/reveal'
import { siteConfig } from '@/lib/site-config'

import { CloudEdge } from '../Decor'
import { ChatIcon, PhoneIcon } from '../icons'
import { SectionHeading } from '../SectionHeading'
import { BookingForm } from './BookingForm'


export function BookingSection() {
  return (
    <section
      id={BOOKING_SECTION_ID}
      aria-labelledby="booking-title"
      className="section-y relative bg-mist"
      style={sectionPadding(64, 104)}
    >
      <CloudEdge className="text-mist" />
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-[clamp(3rem,5vw,6rem)]">
        <div className="lg:col-span-5">
          <SectionHeading
            id="booking-title"
            align="left"
            title={'Hẹn lịch thử\u00A0đồ tại tiệm'}
            description="Chỉ cần 4 thông tin. Gửi xong, nhắn Zalo hoặc gọi để Mây xác nhận lịch và giữ sẵn mẫu bạn chọn."
          />


          {/* Ảnh + liên hệ nhanh (desktop) */}
          <div data-reveal="up" style={revealDelay(120)} className="mt-2 hidden items-center gap-5 rounded-[1.25rem] border border-line bg-white p-3 pr-6 lg:flex">
            <div className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-2xl xl:w-28">
              <Image src={bookingImage} alt="Áo dài lụa vàng chanh của tiệm Mây" fill placeholder="blur" sizes="112px" className="object-cover object-top" />
            </div>
            <div>
              <p className="text-[0.9rem] text-muted">Muốn hỏi nhanh về mẫu và size?</p>
              <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                <a href={siteConfig.phoneHref} className="inline-flex items-center gap-1.5 font-semibold whitespace-nowrap text-primary hover:underline">
                  <PhoneIcon className="size-4" /> {siteConfig.phoneDisplay}
                </a>
                <a
                  href={siteConfig.zaloHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
                >
                  <ChatIcon className="size-4" /> Zalo
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div
            data-reveal="up"
            className="rounded-[1.5rem] border border-line bg-white p-5 shadow-soft-sm sm:rounded-[1.75rem] sm:p-8 lg:p-10 xl:p-12"
          >
            <BookingForm />
          </div>
        </div>
      </div>
    </section>
  )
}
