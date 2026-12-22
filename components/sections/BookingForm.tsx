'use client'

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react'

import { CATEGORY_LABELS, catalog } from '@/data/catalog'
import { extraBookingOptions, OFFER_CODES } from '@/data/offers'
import { BOOKING_EVENT, type BookingRequestDetail } from '@/lib/booking-bus'
import { siteConfig } from '@/lib/site-config'
import { noOrphan } from '@/lib/typography'

import { AlertIcon, CalendarIcon, ChatIcon, CheckIcon, ChevronDownIcon, PhoneIcon } from '../icons'

type Values = { name: string; phone: string; date: string; code: string }
/** 4 trường dữ liệu (F2) + ô đồng ý liên hệ (REQUIREMENTS F2 — v1.13) */
type FieldKey = keyof Values | 'consent'
type Errors = Partial<Record<FieldKey, string>>

const EMPTY: Values = { name: '', phone: '', date: '', code: '' }

/** yyyy-mm-dd theo giờ máy người dùng */
function todayISO() {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

function normalizePhone(raw: string) {
  const digits = raw.replace(/[\s.\-()]/g, '')
  return digits.startsWith('+84') ? `0${digits.slice(3)}` : digits
}

function validate(v: Values, consent: boolean): Errors {
  const errors: Errors = {}
  if (v.name.trim().length < 2) errors.name = 'Vui lòng nhập họ tên của bạn.'
  if (!v.phone.trim()) errors.phone = 'Vui lòng nhập số điện thoại.'
  else if (!/^0\d{9}$/.test(normalizePhone(v.phone))) errors.phone = 'Số điện thoại gồm 10 số, bắt đầu bằng 0 (vd. 0562 108 108).'
  if (!v.date) errors.date = 'Vui lòng chọn ngày thuê.'
  else if (v.date < todayISO()) errors.date = 'Ngày thuê không được ở quá khứ.'
  if (!v.code) errors.code = 'Vui lòng chọn mã mẫu, hoặc chọn "Chưa chọn – nhờ tư vấn".'
  if (!consent) errors.consent = `Vui lòng đánh dấu đồng ý để ${siteConfig.name} liên hệ xác nhận lịch.`
  return errors
}

const formatDate = (iso: string) => iso.split('-').reverse().join('/')

const codeLabel = (code: string) => {
  const extra = extraBookingOptions.find((o) => o.value === code)
  if (extra) return extra.label
  const dress = catalog.find((d) => d.code === code)
  return dress ? `${dress.code} – ${dress.name}` : code
}

// Nhóm mã theo nhóm đầu tiên của mẫu để danh sách dễ tìm
const groupedCodes = Object.entries(CATEGORY_LABELS)
  .map(([cat, label]) => ({ label, items: catalog.filter((d) => d.categories[0] === cat) }))
  .filter((g) => g.items.length)

const inputBase =
  'h-13 w-full rounded-xl border bg-white px-4 text-[1rem] text-ink transition-[border-color,box-shadow] duration-200 outline-none placeholder:text-muted/75 focus:border-primary focus:ring-4 focus:ring-cloud-50'

function Field({
  id,
  label,
  error,
  valid,
  hint,
  children,
}: {
  id: string
  label: string
  error?: string
  /** Hiện dấu ✓ khi ô đã hợp lệ */
  valid?: boolean
  hint?: ReactNode
  children: ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-center gap-1.5 text-[0.95rem] font-semibold text-ink">
        {label} <span aria-hidden className="text-danger">*</span>
        <span className="sr-only">(bắt buộc)</span>
        {valid ? (
          <span className="lightbox-fade ml-auto inline-flex items-center gap-1 text-[0.8rem] font-medium text-primary">
            <CheckIcon className="size-4" /> Hợp lệ
          </span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-start gap-1.5 text-[0.86rem] font-medium text-danger">
          <AlertIcon className="mt-0.5 size-4 shrink-0" />
          <span>{noOrphan(error)}</span>
        </p>
      ) : (
        hint
      )}
    </div>
  )
}

export function BookingForm() {
  const uid = useId()
  const ids: Record<FieldKey, string> = {
    name: `${uid}-name`,
    phone: `${uid}-phone`,
    date: `${uid}-date`,
    code: `${uid}-code`,
    consent: `${uid}-consent`,
  }
  const [values, setValues] = useState<Values>(EMPTY)
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState<Values | null>(null)
  const [flash, setFlash] = useState(false)
  const [prefilled, setPrefilled] = useState<string | null>(null)
  const nameRef = useRef<HTMLInputElement>(null)

  // Nhận yêu cầu điền sẵn mã từ catalog / combo / Tết
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const onRequest = (e: Event) => {
      const { code } = (e as CustomEvent<BookingRequestDetail>).detail
      setSubmitted(null)
      setValues((v) => ({ ...v, code }))
      setErrors((er) => ({ ...er, code: undefined }))
      setFlash(true)
      setPrefilled(code)
      clearTimeout(timer)
      timer = setTimeout(() => {
        setFlash(false)
        nameRef.current?.focus({ preventScroll: true })
      }, 900)
    }
    window.addEventListener(BOOKING_EVENT, onRequest)
    return () => {
      window.removeEventListener(BOOKING_EVENT, onRequest)
      clearTimeout(timer)
    }
  }, [])

  const update = (key: keyof Values) => (e: { target: { value: string } }) => {
    const value = e.target.value
    setValues((v) => ({ ...v, [key]: value }))
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
    if (key === 'code') setPrefilled(null)
  }

  // Kiểm tra từng ô khi rời ô (chỉ báo khi đã nhập mà chưa đúng, không làm phiền ô trống)
  const check = (key: keyof Values) => () => {
    const found = validate(values, consent)[key]
    if (values[key] && found) setErrors((er) => ({ ...er, [key]: found }))
  }
  const isValid = (key: keyof Values) => !!values[key] && !validate(values, consent)[key]

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const found = validate(values, consent)
    setErrors(found)
    if (Object.keys(found).length) {
      const first = (Object.keys(found) as FieldKey[])[0]
      document.getElementById(ids[first])?.focus()
      return
    }
    // TODO(DEV114): chưa có nơi nhận dữ liệu (REQUIREMENTS Q3) — khi chốt thì gửi bằng Server Action.
    setSubmitted({ ...values, phone: normalizePhone(values.phone) })
  }

  if (submitted) {
    return (
      <div className="lightbox-fade text-center" aria-live="polite">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-cloud-50 text-primary">
          <CheckIcon className="size-8" />
        </span>
        <h3 className="mt-5 font-display text-[2rem] leading-tight font-semibold text-ink">Đã ghi nhận thông tin!</h3>
        <p className="mx-auto mt-3 max-w-md text-[1rem] leading-relaxed text-muted">
          {noOrphan(`Nhắn Zalo hoặc gọi ${siteConfig.phoneDisplay} để Mây xác nhận lịch và giữ mẫu cho bạn.`)}
        </p>

        <dl className="mx-auto mt-6 grid max-w-md grid-cols-[auto_1fr] gap-x-6 gap-y-2.5 rounded-2xl bg-mist px-5 py-4 text-left text-[0.92rem]">
          <dt className="text-muted">Họ tên</dt>
          <dd className="font-semibold text-ink">{submitted.name}</dd>
          <dt className="text-muted">Điện thoại</dt>
          <dd className="font-semibold text-ink">{submitted.phone}</dd>
          <dt className="text-muted">Ngày thuê</dt>
          <dd className="font-semibold text-ink">{formatDate(submitted.date)}</dd>
          <dt className="text-muted">Mã mẫu</dt>
          <dd className="font-semibold text-ink">{codeLabel(submitted.code)}</dd>
        </dl>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a
            href={siteConfig.zaloHref}
            target="_blank"
            rel="noopener noreferrer"
            className="press inline-flex h-13 items-center justify-center gap-2 rounded-full bg-primary font-semibold text-white shadow-card transition-colors hover:bg-primary-dark"
          >
            <ChatIcon className="size-[18px]" /> Nhắn Zalo
          </a>
          <a
            href={siteConfig.phoneHref}
            className="press inline-flex h-13 items-center justify-center gap-2 rounded-full border border-primary/30 font-semibold text-primary transition-colors hover:bg-cloud-50"
          >
            <PhoneIcon className="size-[18px]" /> Gọi {siteConfig.phoneDisplay}
          </a>
        </div>
        <button
          type="button"
          onClick={() => {
            setSubmitted(null)
            setValues(EMPTY)
            setConsent(false)
            setErrors({})
            setPrefilled(null)
          }}
          className="mt-5 text-[0.88rem] font-semibold text-muted underline-offset-4 hover:text-primary hover:underline"
        >
          Đặt lịch khác
        </button>
        <p className="mt-4 text-[0.75rem] text-muted/80">Bản demo: thông tin chưa được gửi tự động về tiệm.</p>
      </div>
    )
  }

  const describedBy = (key: keyof Values) => (errors[key] ? `${ids[key]}-error` : undefined)
  const border = (key: keyof Values) => (errors[key] ? 'border-danger' : 'border-muted/70')

  return (
    <form noValidate onSubmit={onSubmit} aria-label="Form đặt lịch thử đồ">
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-6">
        <Field id={ids.name} label="Họ tên" error={errors.name} valid={isValid('name')}>
          <input
            ref={nameRef}
            id={ids.name}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Nguyễn Thị Mây"
            value={values.name}
            onChange={update('name')}
            onBlur={check('name')}
            aria-invalid={!!errors.name}
            aria-describedby={describedBy('name')}
            className={`${inputBase} ${border('name')}`}
          />
        </Field>

        <Field id={ids.phone} label="Số điện thoại" error={errors.phone} valid={isValid('phone')}>
          <input
            id={ids.phone}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="0912 345 678"
            value={values.phone}
            onChange={update('phone')}
            onBlur={check('phone')}
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy('phone')}
            className={`${inputBase} ${border('phone')}`}
          />
        </Field>

        <Field id={ids.date} label="Ngày thuê" error={errors.date} valid={isValid('date')}>
          <input
              id={ids.date}
              name="date"
              type="date"
              value={values.date}
              onChange={update('date')}
              onBlur={check('date')}
              onFocus={(e) => {
                e.currentTarget.min = todayISO()
              }}
              aria-invalid={!!errors.date}
              aria-describedby={describedBy('date')}
              className={`${inputBase} ${border('date')} [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-60`}
            />
        </Field>

        <Field
          id={ids.code}
          label="Mã mẫu"
          error={errors.code}
          hint={
            <p aria-live="polite" className="mt-1.5 min-h-5 text-[0.86rem] font-medium text-primary">
              {prefilled ? (
                <span className="lightbox-fade inline-flex items-start gap-1.5">
                  <CheckIcon className="mt-0.5 size-4 shrink-0" />
                  {noOrphan(`Đã chọn sẵn: ${codeLabel(prefilled)}`)}
                </span>
              ) : null}
            </p>
          }
        >
          <div className="relative">
          <select
            id={ids.code}
            name="code"
            value={values.code}
            onChange={update('code')}
            onBlur={check('code')}
            aria-invalid={!!errors.code}
            aria-describedby={describedBy('code')}
            className={`${inputBase} ${border('code')} appearance-none pr-11 ${
              values.code ? '' : 'text-muted'
            } ${flash ? 'border-primary ring-4 ring-cloud-50' : ''}`}
          >
            <option value="" disabled>
              Chọn mã mẫu
            </option>
            <optgroup label="Ưu đãi">
              <option value={OFFER_CODES.combo}>{codeLabel(OFFER_CODES.combo)}</option>
              <option value={OFFER_CODES.tet}>{codeLabel(OFFER_CODES.tet)}</option>
            </optgroup>
            {groupedCodes.map((group) => (
              <optgroup key={group.label} label={group.label}>
                {group.items.map((d) => (
                  <option key={d.code} value={d.code}>
                    {d.code} – {d.name}
                  </option>
                ))}
              </optgroup>
            ))}
            <option value={OFFER_CODES.consult}>{codeLabel(OFFER_CODES.consult)}</option>
          </select>
            <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-muted" />
          </div>
        </Field>
      </div>

      {/* Đồng ý liên hệ: bắt buộc, không đánh dấu sẵn. Cả dòng là vùng bấm (≥ 44px) */}
      <div className="mt-5">
        <label htmlFor={ids.consent} className="flex min-h-11 cursor-pointer items-start gap-3 py-1">
          <span className="relative mt-0.5 grid size-6 shrink-0 place-items-center">
            <input
              id={ids.consent}
              name="consent"
              type="checkbox"
              checked={consent}
              onChange={(e) => {
                setConsent(e.target.checked)
                if (e.target.checked) setErrors((er) => ({ ...er, consent: undefined }))
              }}
              aria-invalid={!!errors.consent}
              aria-describedby={errors.consent ? `${ids.consent}-error` : undefined}
              className={`peer size-6 cursor-pointer appearance-none rounded-md border bg-white transition-colors checked:border-primary checked:bg-primary focus-visible:ring-4 focus-visible:ring-cloud-50 ${
                errors.consent ? 'border-danger' : 'border-muted/70'
              }`}
            />
            <CheckIcon
              aria-hidden
              className="pointer-events-none absolute size-4 text-white opacity-0 transition-opacity peer-checked:opacity-100"
            />
          </span>
          <span className="text-[1rem] leading-snug text-ink">
            {noOrphan(`Tôi đồng ý để ${siteConfig.name} liên hệ xác nhận lịch; thông tin được bảo mật.`)}
            <span aria-hidden className="text-danger"> *</span>
            <span className="sr-only">(bắt buộc)</span>
          </span>
        </label>
        {errors.consent ? (
          <p
            id={`${ids.consent}-error`}
            role="alert"
            className="mt-1.5 flex items-start gap-1.5 text-[0.86rem] font-medium text-danger"
          >
            <AlertIcon className="mt-0.5 size-4 shrink-0" />
            <span>{noOrphan(errors.consent)}</span>
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        className="press mt-5 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-primary text-[1rem] font-semibold text-white transition-colors hover:bg-primary-dark"
      >
        <CalendarIcon className="size-5" />
        Gửi lịch hẹn thử đồ
      </button>
      <p className="mt-4 text-center text-[0.82rem] text-muted">
        {noOrphan('Cần gấp? Gọi ngay')}{' '}
        <a href={siteConfig.phoneHref} className="font-semibold whitespace-nowrap text-primary hover:underline">
          {siteConfig.phoneDisplay}
        </a>
      </p>
    </form>
  )
}
