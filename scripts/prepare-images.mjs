// Xử lý ảnh gốc trong public/images/library → ảnh webp đã nén, đặt tên theo nhóm (rule R6).
// Chạy: node scripts/prepare-images.mjs
// Ảnh gốc giữ nguyên; chỉ ghi đè các file đích.
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const ROOT = path.resolve(import.meta.dirname, '..')
const LIB = path.join(ROOT, 'public/images/library')
const OUT = path.join(ROOT, 'public/images')
const MAX_EDGE = 1600

const libFiles = fs.readdirSync(LIB)
const findSource = (n) => {
  const file = libFiles.find((f) => f.startsWith(`${n}_`))
  if (!file) throw new Error(`Không tìm thấy ảnh gốc số ${n}`)
  return path.join(LIB, file)
}

// crop: tỉ lệ [left, top, width, height] theo kích thước ảnh gốc (0..1)
const JOBS = [
  // Hero
  { src: 175, out: 'hero/hero-ao-dai-xanh-may.webp' },
  { src: 182, out: 'hero/hero-viet-phuc-tim-khoi.webp', crop: [0, 0.06, 1, 0.94] },

  // Cách tân
  { src: 157, out: 'cach-tan/ad217-1.webp' },
  { src: 155, out: 'cach-tan/ad217-2.webp' },
  { src: 156, out: 'cach-tan/ad217-3.webp' },
  { src: 36, out: 'cach-tan/ct02-1.webp' },
  { src: 35, out: 'cach-tan/ct02-2.webp' },
  { src: 34, out: 'cach-tan/ct02-3.webp' },
  { src: 181, out: 'cach-tan/ct03-1.webp' },
  { src: 178, out: 'cach-tan/ct03-2.webp' },
  { src: 179, out: 'cach-tan/ct03-3.webp' },
  { src: 140, out: 'cach-tan/ct04-1.webp' },
  { src: 138, out: 'cach-tan/ct04-2.webp' },

  // Truyền thống
  { src: 177, out: 'truyen-thong/tt01-1.webp' },
  { src: 176, out: 'truyen-thong/tt01-2.webp' },
  { src: 213, out: 'truyen-thong/tt02-1.webp' },
  { src: 215, out: 'truyen-thong/tt02-2.webp' },
  { src: 214, out: 'truyen-thong/tt02-3.webp' },
  { src: 104, out: 'truyen-thong/tt03-1.webp' },
  { src: 106, out: 'truyen-thong/tt03-2.webp' },
  { src: 105, out: 'truyen-thong/tt03-3.webp' },
  { src: 211, out: 'truyen-thong/tt04-1.webp' },
  { src: 209, out: 'truyen-thong/tt04-2.webp' },
  { src: 218, out: 'truyen-thong/tt05-1.webp', crop: [0, 0, 1, 0.9] },
  { src: 219, out: 'truyen-thong/tt05-2.webp', crop: [0, 0, 1, 0.9] },

  // Cổ phục / Việt phục
  { src: 182, out: 'co-phuc/cp01-1.webp', crop: [0, 0.06, 1, 0.94] },
  { src: 183, out: 'co-phuc/cp01-2.webp', crop: [0, 0.06, 1, 0.94] },
  { src: 184, out: 'co-phuc/cp01-3.webp', crop: [0, 0.06, 1, 0.94] },
  { src: 148, out: 'co-phuc/cp02-1.webp', crop: [0, 0, 1, 0.92] },
  { src: 149, out: 'co-phuc/cp02-2.webp', crop: [0, 0, 1, 0.92] },
  { src: 146, out: 'co-phuc/cp03-1.webp' },
  { src: 145, out: 'co-phuc/cp03-2.webp' },
  { src: 152, out: 'co-phuc/cp04-1.webp', crop: [0, 0.06, 1, 0.94] },
  { src: 154, out: 'co-phuc/cp04-2.webp', crop: [0, 0.06, 1, 0.94] },

  // Nam
  { src: 1, out: 'nam/nam01-1.webp' },
  { src: 2, out: 'nam/nam01-2.webp' },
  { src: 6, out: 'nam/nam02-1.webp' },
  { src: 5, out: 'nam/nam02-2.webp' },
  { src: 25, out: 'nam/nam03-1.webp' },
  { src: 24, out: 'nam/nam03-2.webp' },
  { src: 131, out: 'nam/nam04-1.webp' },
  { src: 130, out: 'nam/nam04-2.webp' },
  { src: 117, out: 'nam/nam05-1.webp' },
  { src: 118, out: 'nam/nam05-2.webp' },

  // Cưới hỏi
  { src: 221, out: 'cuoi-hoi/ch01-1.webp' },
  { src: 222, out: 'cuoi-hoi/ch01-2.webp' },
  { src: 220, out: 'cuoi-hoi/ch01-3.webp' },
  { src: 125, out: 'cuoi-hoi/ch02-1.webp' },
  { src: 124, out: 'cuoi-hoi/ch02-2.webp' },
  { src: 18, out: 'cuoi-hoi/ch03-1.webp' },
  { src: 19, out: 'cuoi-hoi/ch03-2.webp' },
  { src: 128, out: 'cuoi-hoi/ch04-1.webp' },
  { src: 127, out: 'cuoi-hoi/ch04-2.webp' },

  // Bigsize — cắt từng khung sạch từ ảnh ghép có ghi "Size: M đến 5XL (50 - 105kg)"
  { src: 71, out: 'bigsize/bs01-1.webp', crop: [0.5, 0, 0.5, 0.43] },
  { src: 76, out: 'bigsize/bs02-1.webp', crop: [0.53, 0, 0.47, 0.42] },
  { src: 92, out: 'bigsize/bs03-1.webp', crop: [0.53, 0, 0.47, 0.43] },
  { src: 87, out: 'bigsize/bs04-1.webp', crop: [0.5, 0.455, 0.5, 0.545] },
  { src: 203, out: 'bigsize/bs05-1.webp' },

  // Combo cưới
  { src: 15, out: 'combo/combo-be-qua.webp' },
  { src: 17, out: 'combo/combo-le-vu-quy.webp' },

  // Ưu đãi Tết
  { src: 28, out: 'tet/tet-do-son-1.webp' },
  { src: 108, out: 'tet/tet-do-son-2.webp' },
  { src: 4, out: 'tet/tet-nam-do.webp' },

  // Ảnh khách mặc thật
  // Cắt bỏ phần trên có bảng tên thật + ngày cưới của cô dâu chú rể
  { src: 124, out: 'khach/khach-01.webp', crop: [0, 0.373, 1, 0.627] },
  { src: 13, out: 'khach/khach-02.webp' },
  { src: 162, out: 'khach/khach-03.webp' },
  { src: 128, out: 'khach/khach-04.webp' },
  { src: 166, out: 'khach/khach-05.webp' },
  { src: 144, out: 'khach/khach-08.webp' },
  { src: 126, out: 'khach/khach-06.webp' },
  { src: 163, out: 'khach/khach-07.webp' },
  { src: 20, out: 'khach/khach-09.webp' },

  // Logo
  { src: 'main-logo', out: 'brand/logo-may.webp', maxEdge: 480 },
]

for (const job of JOBS) {
  const input = job.src === 'main-logo' ? path.join(OUT, 'main-logo.jpg') : findSource(job.src)
  const target = path.join(OUT, job.out)
  fs.mkdirSync(path.dirname(target), { recursive: true })

  let img = sharp(input).rotate()
  if (job.crop) {
    const meta = await sharp(input).metadata()
    const [l, t, w, h] = job.crop
    const left = Math.round(meta.width * l)
    const top = Math.round(meta.height * t)
    img = img.extract({
      left,
      top,
      width: Math.min(Math.round(meta.width * w), meta.width - left),
      height: Math.min(Math.round(meta.height * h), meta.height - top),
    })
  }
  const edge = job.maxEdge ?? MAX_EDGE
  await img
    .resize({ width: edge, height: edge, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(target)
}

console.log(`Đã xử lý ${JOBS.length} ảnh.`)
