const NBSP = '\u00A0'

/**
 * Chống "rớt 1 chữ" xuống dòng cuối: nối 2 chữ cuối của chuỗi bằng khoảng trắng không ngắt.
 * Dùng cho mọi đoạn text / tiêu đề nhiều chữ (rule R5). Chuỗi 1 chữ giữ nguyên.
 * Chỉ tách theo khoảng trắng thường: NBSP có sẵn trong chuỗi (vd. "áo\u00A0dài") được giữ nguyên.
 */
export function noOrphan(text: string): string {
  const trimmed = text.trim()
  const words = trimmed.split(/[ \t\r\n]+/)
  if (words.length < 2) return trimmed
  const last = words.pop() as string
  const beforeLast = words.pop() as string
  const tail = `${beforeLast}${NBSP}${last}`
  return words.length ? `${words.join(' ')} ${tail}` : tail
}
