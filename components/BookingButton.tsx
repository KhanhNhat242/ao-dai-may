'use client'

import type { ReactNode } from 'react'

import { requestBooking } from '@/lib/booking-bus'

/** Nút cuộn tới form đặt lịch và điền sẵn mã (mẫu / combo / ưu đãi) */
export function BookingButton({ code, className, children }: { code: string; className?: string; children: ReactNode }) {
  return (
    <button type="button" onClick={() => requestBooking(code)} className={className}>
      {children}
    </button>
  )
}
