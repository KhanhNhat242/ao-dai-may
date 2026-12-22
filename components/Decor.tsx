// Hoạ tiết trang trí: mép mây nối các section (lấy cảm hứng từ logo Mây). Chỉ trang trí, ẩn với trình đọc màn hình.

// Đường viền mây: tạo một lần, cố định (không random) để server/client khớp nhau.
const PUFFS = [70, 110, 85, 130, 95, 75, 120, 90, 105, 80, 125, 95, 115, 80, 100, 85]
const VIEW_W = 1600
const VIEW_H = 56

function buildCloudPath() {
  const total = PUFFS.reduce((a, b) => a + b, 0)
  const scale = VIEW_W / total
  let x = 0
  let d = `M0 ${VIEW_H} L0 ${VIEW_H - 14}`
  PUFFS.forEach((w, i) => {
    const width = w * scale
    const peak = VIEW_H - 22 - ((i * 7) % 3) * 9 - (w > 100 ? 8 : 0)
    d += ` C${(x + width * 0.12).toFixed(1)} ${peak} ${(x + width * 0.88).toFixed(1)} ${peak} ${(x + width).toFixed(1)} ${VIEW_H - 14}`
    x += width
  })
  return `${d} L${VIEW_W} ${VIEW_H} Z`
}

const CLOUD_PATH = buildCloudPath()

/**
 * Mép mây nối 2 section khác màu nền: đặt trong section (position: relative),
 * vẽ bằng màu nền của chính section đó và trồi lên phủ phần đáy section phía trên.
 */
export function CloudEdge({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 bottom-full h-[clamp(18px,2.6vw,40px)] ${className}`}
    >
      <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path d={CLOUD_PATH} fill="currentColor" opacity="0.45" transform={`translate(${VIEW_W} 0) scale(-1 1)`} />
        <path d={CLOUD_PATH} fill="currentColor" />
      </svg>
    </div>
  )
}
