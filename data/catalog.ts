import type { StaticImageData } from 'next/image'

import ad217a from '@/public/images/cach-tan/ad217-1.webp'
import ad217b from '@/public/images/cach-tan/ad217-2.webp'
import ad217c from '@/public/images/cach-tan/ad217-3.webp'
import ct02a from '@/public/images/cach-tan/ct02-1.webp'
import ct02b from '@/public/images/cach-tan/ct02-2.webp'
import ct02c from '@/public/images/cach-tan/ct02-3.webp'
import ct03a from '@/public/images/cach-tan/ct03-1.webp'
import ct03b from '@/public/images/cach-tan/ct03-2.webp'
import ct03c from '@/public/images/cach-tan/ct03-3.webp'
import ct04a from '@/public/images/cach-tan/ct04-1.webp'
import ct04b from '@/public/images/cach-tan/ct04-2.webp'
import tt01a from '@/public/images/truyen-thong/tt01-1.webp'
import tt01b from '@/public/images/truyen-thong/tt01-2.webp'
import tt02a from '@/public/images/truyen-thong/tt02-1.webp'
import tt02b from '@/public/images/truyen-thong/tt02-2.webp'
import tt02c from '@/public/images/truyen-thong/tt02-3.webp'
import tt03a from '@/public/images/truyen-thong/tt03-1.webp'
import tt03b from '@/public/images/truyen-thong/tt03-2.webp'
import tt03c from '@/public/images/truyen-thong/tt03-3.webp'
import tt04a from '@/public/images/truyen-thong/tt04-1.webp'
import tt04b from '@/public/images/truyen-thong/tt04-2.webp'
import tt05a from '@/public/images/truyen-thong/tt05-1.webp'
import tt05b from '@/public/images/truyen-thong/tt05-2.webp'
import cp01a from '@/public/images/co-phuc/cp01-1.webp'
import cp01b from '@/public/images/co-phuc/cp01-2.webp'
import cp01c from '@/public/images/co-phuc/cp01-3.webp'
import cp02a from '@/public/images/co-phuc/cp02-1.webp'
import cp02b from '@/public/images/co-phuc/cp02-2.webp'
import cp03a from '@/public/images/co-phuc/cp03-1.webp'
import cp03b from '@/public/images/co-phuc/cp03-2.webp'
import cp04a from '@/public/images/co-phuc/cp04-1.webp'
import cp04b from '@/public/images/co-phuc/cp04-2.webp'
import nam01a from '@/public/images/nam/nam01-1.webp'
import nam01b from '@/public/images/nam/nam01-2.webp'
import nam02a from '@/public/images/nam/nam02-1.webp'
import nam02b from '@/public/images/nam/nam02-2.webp'
import nam03a from '@/public/images/nam/nam03-1.webp'
import nam03b from '@/public/images/nam/nam03-2.webp'
import nam04a from '@/public/images/nam/nam04-1.webp'
import nam04b from '@/public/images/nam/nam04-2.webp'
import nam05a from '@/public/images/nam/nam05-1.webp'
import nam05b from '@/public/images/nam/nam05-2.webp'
import ch01a from '@/public/images/cuoi-hoi/ch01-1.webp'
import ch01b from '@/public/images/cuoi-hoi/ch01-2.webp'
import ch01c from '@/public/images/cuoi-hoi/ch01-3.webp'
import ch02a from '@/public/images/cuoi-hoi/ch02-1.webp'
import ch02b from '@/public/images/cuoi-hoi/ch02-2.webp'
import ch03a from '@/public/images/cuoi-hoi/ch03-1.webp'
import ch03b from '@/public/images/cuoi-hoi/ch03-2.webp'
import ch04a from '@/public/images/cuoi-hoi/ch04-1.webp'
import ch04b from '@/public/images/cuoi-hoi/ch04-2.webp'
import bs01 from '@/public/images/bigsize/bs01-1.webp'
import bs02 from '@/public/images/bigsize/bs02-1.webp'
import bs03 from '@/public/images/bigsize/bs03-1.webp'
import bs04 from '@/public/images/bigsize/bs04-1.webp'
import bs05 from '@/public/images/bigsize/bs05-1.webp'

export const CATEGORIES = ['cach-tan', 'truyen-thong', 'co-phuc', 'nam', 'cuoi-hoi', 'bigsize'] as const
export type Category = (typeof CATEGORIES)[number]

// Nhãn hiển thị — đúng thứ tự REQUIREMENTS F1
export const CATEGORY_LABELS: Record<Category, string> = {
  'cach-tan': 'Cách tân',
  'truyen-thong': 'Truyền thống',
  'co-phuc': 'Cổ phục',
  nam: 'Nam',
  'cuoi-hoi': 'Cưới hỏi',
  bigsize: 'Bigsize',
}

export const SIZES = ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'] as const
export type Size = (typeof SIZES)[number]

// Mô tả ngắn hiện khi chọn nhóm — giọng trung tính, tôn trọng (REQUIREMENTS 7.5, Inclusive Design)
export const CATEGORY_NOTES: Record<Category, string> = {
  'cach-tan': 'Dáng áo hiện đại, tay rộng, nhiều màu pastel để chụp ảnh và đi tiệc.',
  'truyen-thong': 'Áo dài tà dài cổ điển, lụa và nhung, hợp chụp Tết và lễ.',
  'co-phuc': 'Việt phục, áo tấc và cổ phục cho buổi chụp ảnh mang nét xưa.',
  nam: 'Áo dài nam cho chú rể, bê quả và chụp ảnh đôi.',
  'cuoi-hoi': 'Trang phục dâu rể, bà sui và bê quả cho đám hỏi, đám cưới.',
  bigsize: 'Mẫu có size lớn đến 5XL, để mọi dáng người đều chọn được áo ưng ý.',
}

/** Size còn bằng chữ, gộp các size liền nhau: ['M','L','XL','2XL'] → "M–2XL"; ['S','M','XL'] → "S, M, XL" */
export function formatSizes(sizes: readonly Size[]): string {
  const idx = [...sizes].map((s) => SIZES.indexOf(s)).sort((a, b) => a - b)
  const parts: string[] = []
  let start = 0
  for (let i = 1; i <= idx.length; i++) {
    if (i === idx.length || idx[i] !== idx[i - 1] + 1) {
      const run = idx.slice(start, i)
      parts.push(run.length >= 3 ? `${SIZES[run[0]]}–${SIZES[run.at(-1) as number]}` : run.map((n) => SIZES[n]).join(', '))
      start = i
    }
  }
  return parts.join(', ')
}

export type DressImage = { src: StaticImageData; alt: string }

export type Dress = {
  code: string
  name: string
  categories: Category[]
  images: DressImage[]
  availableSizes: Size[]
  /** true = mã mẫu / size còn là dữ liệu mẫu, cần thay bằng dữ liệu thật (REQUIREMENTS A13) */
  isPlaceholder?: boolean
}

const range = (from: Size, to: Size): Size[] => SIZES.slice(SIZES.indexOf(from), SIZES.indexOf(to) + 1)

// TODO(DEV114): thay mã mẫu & size còn bằng danh sách thật của tiệm (REQUIREMENTS Q11).
// Thông tin thật đã có: mã AD217 (ảnh 155–158), size nam M–5XL (ảnh 71/76/87/92), "Đủ size S → 5XL" (ảnh 203).
export const catalog: Dress[] = [
  {
    code: 'AD217',
    name: 'Áo dài cách tân hồng gấm',
    categories: ['cach-tan'],
    images: [
      { src: ad217a, alt: 'Áo dài cách tân hồng gấm, mẫu ngồi cầm quạt mây' },
      { src: ad217b, alt: 'Áo dài cách tân hồng gấm, dáng đứng toàn thân' },
      { src: ad217c, alt: 'Áo dài cách tân hồng gấm, tay áo rộng' },
    ],
    availableSizes: ['S', 'M', 'L', 'XL'],
    isPlaceholder: true,
  },
  {
    code: 'CT02',
    name: 'Cách tân xanh hoa nhí',
    categories: ['cach-tan'],
    images: [
      { src: ct02a, alt: 'Áo dài cách tân xanh hoa nhí chụp ở chợ' },
      { src: ct02b, alt: 'Áo dài cách tân xanh hoa nhí bên xe máy' },
      { src: ct02c, alt: 'Áo dài cách tân xanh hoa nhí đội nón lá' },
    ],
    availableSizes: ['S', 'M', 'L', 'XL', '2XL'],
    isPlaceholder: true,
  },
  {
    code: 'CT03',
    name: 'Cách tân hồng sen tay rộng',
    categories: ['cach-tan'],
    images: [
      { src: ct03a, alt: 'Áo dài cách tân hồng sen tay rộng cầm nón lá' },
      { src: ct03b, alt: 'Áo dài cách tân hồng sen chụp cận' },
      { src: ct03c, alt: 'Áo dài cách tân hồng sen dáng đứng' },
    ],
    availableSizes: ['M', 'L', 'XL'],
    isPlaceholder: true,
  },
  {
    code: 'CT04',
    name: 'Cách tân xanh ngọc gấm',
    categories: ['cach-tan'],
    images: [
      { src: ct04a, alt: 'Áo dài cách tân xanh ngọc gấm dáng đứng' },
      { src: ct04b, alt: 'Áo dài cách tân xanh ngọc gấm toàn thân' },
    ],
    availableSizes: ['S', 'M', 'L'],
    isPlaceholder: true,
  },
  {
    code: 'TT01',
    name: 'Áo dài lụa xanh mây',
    categories: ['truyen-thong'],
    images: [
      { src: tt01a, alt: 'Áo dài truyền thống lụa xanh mây trên phố kiến trúc trắng' },
      { src: tt01b, alt: 'Áo dài lụa xanh mây, tà áo dài chấm đất' },
    ],
    availableSizes: ['S', 'M', 'L', 'XL'],
    isPlaceholder: true,
  },
  {
    code: 'TT02',
    name: 'Áo dài lụa vàng chanh',
    categories: ['truyen-thong'],
    images: [
      { src: tt02a, alt: 'Áo dài truyền thống lụa vàng chanh bên bình hoa' },
      { src: tt02b, alt: 'Áo dài lụa vàng chanh, mẫu ngồi cười' },
      { src: tt02c, alt: 'Áo dài lụa vàng chanh treo trên ma-nơ-canh tại tiệm Mây' },
    ],
    availableSizes: ['S', 'M', 'L', 'XL', '2XL', '3XL'],
    isPlaceholder: true,
  },
  {
    code: 'TT03',
    name: 'Áo dài nhung đỏ đón Tết',
    categories: ['truyen-thong'],
    images: [
      { src: tt03a, alt: 'Áo dài nhung đỏ trước cửa gỗ cổ' },
      { src: tt03b, alt: 'Áo dài nhung đỏ, mẫu ngồi trên bậc đá' },
      { src: tt03c, alt: 'Áo dài nhung đỏ tà dài trải đất' },
    ],
    availableSizes: ['S', 'M', 'L', 'XL'],
    isPlaceholder: true,
  },
  {
    code: 'TT04',
    name: 'Áo dài đen cổ điển',
    categories: ['truyen-thong'],
    images: [
      { src: tt04a, alt: 'Áo dài đen cổ điển dưới mái vòm' },
      { src: tt04b, alt: 'Áo dài đen cổ điển đeo kính râm' },
    ],
    availableSizes: ['S', 'M', 'L', 'XL', '2XL'],
    isPlaceholder: true,
  },
  {
    code: 'TT05',
    name: 'Áo dài gấm xanh lá',
    categories: ['truyen-thong'],
    images: [
      { src: tt05a, alt: 'Áo dài gấm xanh lá cầm hoa đỏ' },
      { src: tt05b, alt: 'Áo dài gấm xanh lá bên tường vàng' },
    ],
    availableSizes: ['S', 'M', 'L'],
    isPlaceholder: true,
  },
  {
    code: 'CP01',
    name: 'Việt phục tím khói',
    categories: ['co-phuc'],
    images: [
      { src: cp01a, alt: 'Việt phục tím khói phối khăn trắng dưới tán cây' },
      { src: cp01b, alt: 'Việt phục tím khói chụp cận' },
      { src: cp01c, alt: 'Việt phục tím khói tay áo bay' },
    ],
    availableSizes: ['S', 'M', 'L', 'XL'],
    isPlaceholder: true,
  },
  {
    code: 'CP02',
    name: 'Cổ phục đỏ son',
    categories: ['co-phuc'],
    images: [
      { src: cp02a, alt: 'Cổ phục đỏ son trước đình cổ' },
      { src: cp02b, alt: 'Cổ phục đỏ son bên hòn non bộ' },
    ],
    availableSizes: ['M', 'L', 'XL'],
    isPlaceholder: true,
  },
  {
    code: 'CP03',
    name: 'Áo tấc trắng ngà',
    categories: ['co-phuc'],
    images: [
      { src: cp03a, alt: 'Áo tấc trắng ngà bên bình hoa ly' },
      { src: cp03b, alt: 'Áo tấc trắng ngà, mẫu ngồi bên bàn trà' },
    ],
    availableSizes: ['S', 'M', 'L'],
    isPlaceholder: true,
  },
  {
    code: 'CP04',
    name: 'Cổ phục kem ngà khăn vấn',
    categories: ['co-phuc'],
    images: [
      { src: cp04a, alt: 'Cổ phục kem ngà, mẫu ngồi bên chum gốm' },
      { src: cp04b, alt: 'Cổ phục kem ngà dáng ngồi nghiêng' },
    ],
    availableSizes: ['S', 'M', 'L', 'XL'],
    isPlaceholder: true,
  },
  {
    code: 'NAM01',
    name: 'Áo dài nam gấm kem',
    categories: ['nam'],
    images: [
      { src: nam01a, alt: 'Áo dài nam gấm kem cầm quạt mo' },
      { src: nam01b, alt: 'Áo dài nam gấm kem chụp nửa người' },
    ],
    availableSizes: ['M', 'L', 'XL', '2XL'],
    isPlaceholder: true,
  },
  {
    code: 'NAM02',
    name: 'Áo dài nam gấm đỏ',
    categories: ['nam', 'cuoi-hoi'],
    images: [
      { src: nam02a, alt: 'Áo dài nam gấm đỏ cầm quạt' },
      { src: nam02b, alt: 'Áo dài nam gấm đỏ chụp nửa người' },
    ],
    availableSizes: ['M', 'L', 'XL', '2XL'],
    isPlaceholder: true,
  },
  {
    code: 'NAM03',
    name: 'Áo dài nam rêu khăn choàng',
    categories: ['nam'],
    images: [
      { src: nam03a, alt: 'Áo dài nam màu rêu cầm quạt' },
      { src: nam03b, alt: 'Áo dài nam màu rêu có khăn choàng' },
    ],
    availableSizes: ['M', 'L', 'XL'],
    isPlaceholder: true,
  },
  {
    code: 'NAM04',
    name: 'Áo dài nam xanh mây',
    categories: ['nam'],
    images: [
      { src: nam04a, alt: 'Áo dài nam xanh mây trước cửa gỗ' },
      { src: nam04b, alt: 'Áo dài nam xanh mây cười tươi' },
    ],
    availableSizes: ['M', 'L', 'XL'],
    isPlaceholder: true,
  },
  {
    code: 'NAM05',
    name: 'Áo dài nam đen the',
    categories: ['nam'],
    images: [
      { src: nam05a, alt: 'Áo dài nam đen the dáng đứng' },
      { src: nam05b, alt: 'Áo dài nam đen the chụp cận' },
    ],
    availableSizes: ['L', 'XL'],
    isPlaceholder: true,
  },
  {
    code: 'CH01',
    name: 'Áo cưới Việt phục đỏ',
    categories: ['cuoi-hoi', 'co-phuc'],
    images: [
      { src: ch01a, alt: 'Cô dâu mặc áo cưới Việt phục đỏ trước cửa gỗ chạm' },
      { src: ch01b, alt: 'Áo cưới Việt phục đỏ cầm quạt' },
      { src: ch01c, alt: 'Áo cưới Việt phục đỏ trên ma-nơ-canh tại tiệm Mây' },
    ],
    availableSizes: ['S', 'M', 'L', 'XL', '2XL'],
    isPlaceholder: true,
  },
  {
    code: 'CH02',
    name: 'Cặp áo dài dâu rể hồng phấn',
    categories: ['cuoi-hoi'],
    images: [
      { src: ch02a, alt: 'Cặp dâu rể mặc áo dài hồng phấn trong lễ gia tiên' },
      { src: ch02b, alt: 'Cặp dâu rể áo dài hồng phấn trước bàn thờ gia tiên' },
    ],
    availableSizes: range('S', '3XL'),
    isPlaceholder: true,
  },
  {
    code: 'CH03',
    name: 'Áo dài bê quả hồng',
    categories: ['cuoi-hoi'],
    images: [
      { src: ch03a, alt: 'Cô dâu áo dài đỏ cùng nhóm bê quả áo dài hồng' },
      { src: ch03b, alt: 'Nhóm bê quả áo dài hồng ngồi quanh cô dâu' },
    ],
    availableSizes: range('S', '2XL'),
    isPlaceholder: true,
  },
  {
    code: 'CH04',
    name: 'Cặp áo tấc dâu rể kem',
    categories: ['cuoi-hoi', 'co-phuc'],
    images: [
      { src: ch04a, alt: 'Cặp dâu rể mặc áo tấc kem trước chùa' },
      { src: ch04b, alt: 'Cặp dâu rể áo tấc kem chụp ở nhà cổ' },
    ],
    availableSizes: ['M', 'L', 'XL'],
    isPlaceholder: true,
  },
  {
    code: 'BS01',
    name: 'Áo dài nam gấm hoạ tiết lam',
    categories: ['bigsize', 'nam'],
    images: [{ src: bs01, alt: 'Áo dài nam gấm hoạ tiết lam, size M đến 5XL' }],
    availableSizes: range('M', '5XL'),
  },
  {
    code: 'BS02',
    name: 'Áo dài nam đỏ trơn',
    categories: ['bigsize', 'nam'],
    images: [{ src: bs02, alt: 'Áo dài nam đỏ trơn, size M đến 5XL' }],
    availableSizes: range('M', '5XL'),
  },
  {
    code: 'BS03',
    name: 'Áo dài nam gấm đen',
    categories: ['bigsize', 'nam'],
    images: [{ src: bs03, alt: 'Áo dài nam gấm đen, size M đến 5XL' }],
    availableSizes: range('M', '5XL'),
  },
  {
    code: 'BS04',
    name: 'Áo dài nam hồng phấn',
    categories: ['bigsize', 'nam'],
    images: [{ src: bs04, alt: 'Áo dài nam hồng phấn, size M đến 5XL' }],
    availableSizes: range('M', '5XL'),
  },
  {
    code: 'BS05',
    name: 'Áo dài nữ đủ size nhiều màu',
    categories: ['bigsize'],
    images: [{ src: bs05, alt: 'Nhiều mẫu áo dài nữ xếp cạnh nhau, đủ size S đến 5XL' }],
    availableSizes: range('S', '5XL'),
  },
]

/**
 * Moodboard đầu tab "Tất cả" (REQUIREMENTS 7.5 — v1.7), đúng thứ tự ô a–j trong .moodboard (globals.css).
 * Ô c đứng dưới chú thích "Cách tân", e dưới "Cổ phục", a trên "Truyền thống", j cạnh "Cưới hỏi".
 */
export const CATALOG_SHOWCASE = ['TT02', 'CT03', 'AD217', 'NAM04', 'CP01', 'BS05', 'TT03', 'CH03', 'NAM02', 'CH02'] as const
