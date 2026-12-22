'use client'

// Nguồn: component "card-hand-gallery" (21st.dev), đã chỉnh cho dự án Áo dài Mây:
// - màu dùng token trong globals.css (ink / muted / line / mist) thay cho token shadcn;
// - ảnh dùng next/image (ảnh tĩnh, có blur) thay cho <img>;
// - `description` nhận ReactNode để đặt size còn + nút đặt lịch; thêm `ariaLabel`.
import * as React from 'react'
import Image, { type StaticImageData } from 'next/image'
import { motion, useReducedMotion } from 'motion/react'

import { cn } from '@/lib/utils'

export interface FanCardItem {
  /** Mã duy nhất, ổn định. */
  id: string
  /** Ảnh mặt thẻ. */
  src: StaticImageData | string
  /** Hiện bên cạnh khi thẻ đang chọn. */
  title: string
  /** Dòng nhỏ phía trên tiêu đề (vd. mã mẫu). */
  eyebrow?: string
  /** Nội dung phía bên kia khi thẻ đang chọn. */
  description?: React.ReactNode
  /** Tên cho trình đọc màn hình; mặc định là title. */
  ariaLabel?: string
}

export interface CardHandGalleryProps {
  cards: readonly FanCardItem[]
  activeId?: string
  /** Chiều rộng thẻ (px), cao theo tỉ lệ 5:7; tự thu nhỏ khi khung hẹp. */
  cardWidth?: number
  className?: string
  defaultActiveId?: string
  onSelect?: (card: FanCardItem) => void
}

/** Tốc độ vuốt (px/s) đủ để chọn thẻ dù kéo ngắn. */
const SELECT_VELOCITY = -600

/** Thẻ đang nằm trong "bàn tay" nhỏ hơn thẻ đang chọn. */
const HAND_SCALE = 0.72

const COARSE_POINTER = '(pointer: coarse)'

function subscribeFinePointer(onChange: () => void) {
  const query = window.matchMedia(COARSE_POINTER)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

function getFinePointer() {
  return !window.matchMedia(COARSE_POINTER).matches
}

/** Xếp thẻ thành cung đối xứng quanh giữa. */
function fanTransform(index: number, count: number, spacing: number) {
  const offset = index - (count - 1) / 2
  // Tổng góc xòe cố định: càng nhiều thẻ, xòe càng khít.
  const stepDeg = count > 1 ? Math.min(9, 46 / (count - 1)) : 0
  const rotate = offset * stepDeg

  return {
    rotate,
    x: offset * spacing,
    y: Math.abs(rotate) * 1.9,
  }
}

export function CardHandGallery({
  cards,
  activeId: controlledActiveId,
  cardWidth = 224,
  className,
  defaultActiveId,
  onSelect,
}: CardHandGalleryProps) {
  const shouldReduceMotion = useReducedMotion()
  const fanRef = React.useRef<HTMLDivElement>(null)
  // Đánh dấu đang kéo để bỏ qua cú click ngay sau đó.
  const draggingRef = React.useRef(false)
  const [fanWidth, setFanWidth] = React.useState<number | null>(null)
  const [internalActiveId, setInternalActiveId] = React.useState(defaultActiveId ?? cards[0]?.id)
  const [hoveredId, setHoveredId] = React.useState<string | null>(null)
  // Kéo thẻ chiếm trục dọc khi chạm → trên điện thoại sẽ không cuộn được trang. Chỉ bật cho chuột.
  const canDrag = React.useSyncExternalStore(subscribeFinePointer, getFinePointer, () => false)

  // Id không có trong danh sách → quay về thẻ đầu, tránh trạng thái không có thẻ nào được chọn.
  const requestedId = controlledActiveId ?? internalActiveId
  const activeId = cards.some((card) => card.id === requestedId) ? requestedId : cards[0]?.id
  const activeIndex = cards.findIndex((card) => card.id === activeId)
  const activeCard = cards[activeIndex]

  React.useEffect(() => {
    const node = fanRef.current
    if (!node) return

    const observer = new ResizeObserver(([entry]) => {
      setFanWidth(entry.contentRect.width)
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  // Khung hẹp thì thu nhỏ thẻ thay vì tràn.
  const width = fanWidth === null ? cardWidth : Math.min(cardWidth, fanWidth * 0.55)

  // Mọi khoảng di chuyển tính theo kích thước thẻ để bố cục giữ nguyên ở mọi chiều rộng.
  const height = width * 1.4
  const baseBottom = height * 0.09
  const hoverLift = height * 0.34
  const activeLift = height * 0.62
  const selectDistance = -height * 0.5

  const handCards = cards.filter((card) => card.id !== activeId)
  const hoveredIndex = hoveredId ? handCards.findIndex((card) => card.id === hoveredId) : -1

  // Giới hạn độ xòe ngang để thẻ ngoài cùng (kể cả khi phóng to lúc rê chuột) không bị cắt.
  const maxOffset = (handCards.length - 1) / 2
  const halfAvailable = fanWidth === null ? Number.POSITIVE_INFINITY : fanWidth / 2 - width * 0.45
  const fanSpacing =
    maxOffset > 0
      ? Math.min(width * (handCards.length > 5 ? 0.43 : 0.52), Math.max(width * 0.23, halfAvailable / maxOffset))
      : 0

  const cardTransition = shouldReduceMotion
    ? { duration: 0.16, ease: 'easeOut' as const }
    : { damping: 30, mass: 0.9, stiffness: 340, type: 'spring' as const }

  const textTransition = { duration: shouldReduceMotion ? 0 : 0.32 }
  const textOffset = shouldReduceMotion ? 0 : 10

  function clearHover(id: string) {
    setHoveredId((current) => (current === id ? null : current))
  }

  function selectCard(card: FanCardItem) {
    if (card.id === activeId) return
    clearHover(card.id)
    if (controlledActiveId === undefined) setInternalActiveId(card.id)
    onSelect?.(card)
  }

  return (
    <div className={cn('flex w-full flex-col items-center gap-6 md:flex-row md:items-center md:gap-8 lg:gap-12', className)}>
      <div className="w-full shrink-0 text-center md:w-52 md:text-right lg:w-64">
        {activeCard ? (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: textOffset }}
            key={activeCard.id}
            transition={textTransition}
          >
            <p className="text-[0.8rem] font-semibold text-muted tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} / {String(cards.length).padStart(2, '0')}
              {activeCard.eyebrow ? <span className="text-ink"> · {activeCard.eyebrow}</span> : null}
            </p>
            <h3 className="mt-2 font-display text-[1.75rem] leading-tight font-semibold text-balance text-ink lg:text-[2.1rem]">
              {activeCard.title}
            </h3>
          </motion.div>
        ) : null}
      </div>

      {/* isolate: z-index của thẻ (tới 100) chỉ có hiệu lực trong vùng xòe bài, không đè lên modal */}
      <div className="relative isolate w-full min-w-0 flex-1" ref={fanRef} style={{ minHeight: height * 1.78 }}>
        {cards.map((card) => {
          const isActive = card.id === activeId
          const handIndex = handCards.findIndex((candidate) => candidate.id === card.id)

          // Lớp ngoài giữ vị trí nghỉ (không đổi khi rê chuột); lớp trong mang độ nhấc khi rê.
          // Theo dõi hover ở lớp ngoài để thẻ không trượt khỏi con trỏ rồi nhấp nháy.
          let slot: { rotate: number; scale: number; x: number; y: number }
          let lift = { rotate: 0, scale: 1, x: 0, y: 0 }
          let zIndex: number

          if (isActive) {
            slot = { rotate: 0, scale: 1, x: 0, y: -activeLift }
            zIndex = 100
          } else {
            const fan = fanTransform(handIndex, handCards.length, fanSpacing)
            const isHovered = card.id === hoveredId
            // Thẻ bên cạnh dạt ra, càng xa càng ít.
            const neighborShift =
              hoveredIndex !== -1 && !isHovered
                ? (Math.sign(handIndex - hoveredIndex) * width * 0.14) / Math.max(1, Math.abs(handIndex - hoveredIndex))
                : 0
            // Nhấc lên một độ cao cố định để thẻ rời hẳn mép dưới dù đang ở vị trí nào trên cung.
            const dx = neighborShift
            const dy = isHovered ? -hoverLift - fan.y : 0
            // Lớp trong nằm trong hệ toạ độ đã xoay/thu nhỏ của lớp ngoài → quy đổi ngược.
            const rad = (-fan.rotate * Math.PI) / 180

            slot = { rotate: fan.rotate, scale: HAND_SCALE, x: fan.x, y: fan.y }
            lift = {
              rotate: isHovered ? -fan.rotate * 0.45 : 0,
              scale: isHovered ? 1.08 : 1,
              x: (dx * Math.cos(rad) - dy * Math.sin(rad)) / HAND_SCALE,
              y: (dx * Math.sin(rad) + dy * Math.cos(rad)) / HAND_SCALE,
            }
            zIndex = isHovered ? 60 : 10 + handIndex
          }

          return (
            <motion.div
              animate={slot}
              className="absolute left-1/2"
              initial={false}
              key={card.id}
              onHoverEnd={() => clearHover(card.id)}
              onHoverStart={() => {
                if (!isActive) setHoveredId(card.id)
              }}
              style={{ bottom: baseBottom, marginLeft: -width / 2, zIndex }}
              transition={cardTransition}
            >
              <motion.div animate={lift} initial={false} transition={cardTransition}>
                <motion.button
                  aria-label={card.ariaLabel ?? card.title}
                  aria-pressed={isActive}
                  className={cn('block rounded-xl', isActive ? 'cursor-default' : 'cursor-grab active:cursor-grabbing')}
                  drag={canDrag && !isActive ? 'y' : false}
                  dragConstraints={{ bottom: 0, top: -height * 1.65 }}
                  dragElastic={0.12}
                  dragSnapToOrigin
                  onBlur={() => clearHover(card.id)}
                  // Enter/Space kích hoạt click như thường; kéo thì cờ đã bật từ trước nên bỏ qua.
                  onClick={() => {
                    if (draggingRef.current) {
                      draggingRef.current = false
                      return
                    }
                    selectCard(card)
                  }}
                  onDragEnd={(_event, info) => {
                    if (info.offset.y < selectDistance || info.velocity.y < SELECT_VELOCITY) selectCard(card)
                  }}
                  onDragStart={() => {
                    draggingRef.current = true
                  }}
                  onFocus={() => {
                    if (!isActive) setHoveredId(card.id)
                  }}
                  onPointerDown={() => {
                    draggingRef.current = false
                  }}
                  type="button"
                >
                  {/* Trang trí: tên đã có ở nhãn nút và chữ bên cạnh */}
                  <span
                    className="relative block overflow-hidden rounded-xl border border-line bg-mist shadow-soft select-none"
                    style={{ width, height: width * 1.4 }}
                  >
                    <Image
                      src={card.src}
                      alt=""
                      fill
                      draggable={false}
                      placeholder={typeof card.src === 'string' ? 'empty' : 'blur'}
                      sizes={`${Math.round(cardWidth)}px`}
                      className="pointer-events-none object-cover object-top"
                    />
                  </span>
                </motion.button>
              </motion.div>
            </motion.div>
          )
        })}
      </div>

      <div aria-live="polite" className="w-full shrink-0 text-center md:w-52 md:text-left lg:w-64">
        {activeCard?.description ? (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="text-[0.95rem] leading-relaxed text-pretty text-muted"
            initial={{ opacity: 0, y: textOffset }}
            key={activeCard.id}
            transition={textTransition}
          >
            {activeCard.description}
          </motion.div>
        ) : null}
      </div>
    </div>
  )
}
