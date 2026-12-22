// Kênh nhỏ để các khối (catalog, combo, Tết) yêu cầu form đặt lịch điền sẵn mã và cuộn tới.
export const BOOKING_EVENT = 'may:request-booking'
export const BOOKING_SECTION_ID = 'dat-lich'

export type BookingRequestDetail = { code: string }

export function requestBooking(code: string) {
  window.dispatchEvent(new CustomEvent<BookingRequestDetail>(BOOKING_EVENT, { detail: { code } }))
  document.getElementById(BOOKING_SECTION_ID)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
