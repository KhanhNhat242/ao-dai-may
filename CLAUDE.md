# RULES DỰ ÁN — Website demo "Áo dài Mây" (Phiếu DEV 114)

@AGENTS.md
@docs/REQUIREMENTS.md

Mọi thay đổi, thêm mới trong repo này **bắt buộc** tuân theo các rule dưới đây.
Nguồn sự thật về nghiệp vụ là [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md). Rule này nói **cách làm**; REQUIREMENTS nói **làm gì**.

---

## R1. Quy trình bắt buộc cho mọi task

1. **Đọc lại** phần liên quan trong `docs/REQUIREMENTS.md` trước khi code.
2. **Đối chiếu** task với yêu cầu:
   - Task nằm trong F1–F6 → làm.
   - Task **mâu thuẫn** với REQUIREMENTS → dừng lại, báo người dùng, không tự quyết.
   - Task **mới / ngoài phạm vi** → cập nhật REQUIREMENTS trước (thêm mục + dòng Lịch sử thay đổi), rồi mới code.
3. Có dùng API Next.js → **đọc guide trong `node_modules/next/dist/docs/`** trước (đây là Next 16, khác dữ liệu huấn luyện). Chú ý `cacheComponents: true` và `partialPrefetching: true` đang bật trong `next.config.ts`.
4. Khi có câu trả lời cho câu hỏi ở mục 9 (Q1–Q9) → sửa REQUIREMENTS (chuyển từ "câu hỏi"/"giả định" thành yêu cầu chính thức) rồi mới sửa code.
5. Xong task → chạy `npm run lint` và `npm run build`; tự kiểm theo **R10 Definition of Done**.

## R2. Không bịa nội dung (quan trọng nhất)

- **Chỉ dùng thông tin có trong REQUIREMENTS.** Không tự đặt giá thuê lẻ, giờ mở cửa, số nhà, năm thành lập, số chi nhánh, tên khách, lời đánh giá.
- Các con số USP phải **đúng nguyên văn**: `5,0★ / 560 đánh giá Google`, `17K người theo dõi Facebook`, `100% đề xuất / 393 đánh giá`, `size S–5XL`, `Combo cưới 2 triệu`, `thuê Tết 7 ngày tính 1 ngày`. Không làm tròn, không phóng đại, không thêm "số 1 Biên Hòa"...
- Thông tin chưa có → hiển thị **"Liên hệ để báo giá"**, **"Xem đường đi trên Google Maps"**, hoặc để trống có chủ đích. Không điền số giả.
- Ảnh tạm / nội dung mẫu phải có cờ `isPlaceholder: true` trong dữ liệu và một `// TODO(DEV114): thay bằng ... từ Drive` ở chỗ khai báo.
- Không dùng ảnh stock rồi trình bày như "ảnh khách mặc thật".

## R3. Nguồn dữ liệu tập trung — không hardcode rải rác

| Dữ liệu | File duy nhất |
|---|---|
| Thông tin tiệm: tên, SĐT, link Zalo, Facebook, Google Maps, USP | `lib/site-config.ts` |
| Danh sách mẫu (catalog) | `data/catalog.ts` |
| Nhóm catalog & thang size | `data/catalog.ts` (export hằng số) |
| Combo cưới, ưu đãi Tết | `data/offers.ts` |
| Feedback & ảnh khách | `data/testimonials.ts` |

- Component **import** từ các file trên, **không** gõ lại `0562108108`, link Facebook, con số USP... trong JSX.
- Kiểu dữ liệu chuẩn (mở rộng được nhưng không bỏ trường):

```ts
export const CATEGORIES = ['cach-tan', 'truyen-thong', 'co-phuc', 'nam', 'cuoi-hoi', 'bigsize'] as const
// Nhãn hiển thị: Cách tân / Truyền thống / Cổ phục / Nam / Cưới hỏi / Bigsize — đúng thứ tự này
export const SIZES = ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'] as const

export type Dress = {
  code: string                 // mã mẫu, duy nhất, dùng cho form đặt lịch
  name: string
  categories: Category[]       // một mẫu có thể thuộc nhiều nhóm
  images: { src: string; alt: string }[]  // ít nhất 1 ảnh
  availableSizes: Size[]       // "size còn"
  isPlaceholder?: boolean
}
```

## R4. Form "Đặt lịch thử đồ"

- Đúng **4 trường**: Họ tên, SĐT, Ngày thuê, Mã mẫu, cộng **ô đồng ý liên hệ bắt buộc** (REQUIREMENTS F2 — v1.13; tên tiệm lấy từ `siteConfig.name`). Muốn thêm trường (ghi chú, size…) → cập nhật REQUIREMENTS trước.
- Validate: họ tên bắt buộc; SĐT Việt Nam 10 số bắt đầu bằng `0` (cho phép nhập `+84`); ngày thuê **không ở quá khứ**; mã mẫu chọn từ danh sách (mã trong catalog + "Combo cưới hỏi 2 triệu" + "Ưu đãi thuê Tết 7 ngày" + "Chưa chọn – nhờ tư vấn", xem REQUIREMENTS A12).
- Đi từ catalog / khối Combo / khối Tết sang form → mã được **điền sẵn** (gọi `requestBooking(code)` trong `lib/booking-bus.ts`, form tự cuộn tới và điền).
- Chưa có backend (Q3): sau khi gửi thành công hiển thị xác nhận + nút **Gọi** và **Nhắn Zalo**. Khi chốt nơi nhận dữ liệu thì làm bằng Server Action (đọc `node_modules/next/dist/docs/01-app/02-guides/forms.md`), validate lại ở server.
- Thông báo lỗi tiếng Việt, rõ ràng, đặt ngay dưới trường lỗi.

## R5. Thiết kế & giao diện

- **Mobile-first.** Viết style cho màn 360px trước, rồi mở rộng bằng breakpoint `sm/md/lg`. Kiểm tra ở 360 / 390 / 768 / 1280px.
- Phong cách: **nhẹ nhàng, nữ tính, ảnh lớn kiểu lookbook**. Ảnh là nhân vật chính, chữ ít, nhiều khoảng trắng.
- **Màu chỉ lấy từ design tokens** khai báo trong `app/globals.css` (`@theme`), đã chốt ở REQUIREMENTS mục 7.3. Không viết mã hex trực tiếp trong component (ngoại lệ: SVG trang trí dùng `currentColor` hoặc biến CSS).

| Token (class Tailwind) | Mã | Dùng cho |
|---|---|---|
| `cream` | `#FFFCF8` | Nền chính |
| `mist` | `#F2F8FB` | Nền section xen kẽ |
| `cloud-50` | `#DCEEF5` | Chip, viền nhẹ |
| `cloud` | `#2B7A9E` | Xanh logo, trang trí |
| `primary` | `#246B8B` | CTA, link, tab đang chọn, Footer |
| `ink` | `#232B30` | Chữ chính |
| `muted` | `#55636B` | Chữ phụ |
| `son` | `#B8322A` | **Chỉ** khối Tết & Combo cưới |
| `gold-50` / `gold` | `#F6E4B8` / `#D4A34A` | **Chỉ** khối Tết & Combo cưới |
| `cream-warm` | `#FBF4EC` | Nền khối Combo cưới |
| `line` | `#EFE8DC` | Viền |
| `danger` | `#B8322A` | Chữ / viền báo lỗi form (dùng được ngoài khối Tết & Combo) |

- Đỏ son / vàng chỉ là "chút" điểm xuyết trong khối Ưu đãi Tết & Combo cưới; không dùng làm màu chủ đạo toàn site.
- Khoảng cách section dùng đúng bảng ở REQUIREMENTS 7.3; không tự đặt padding khác khi chưa cập nhật bảng.
- **Không để 1 chữ rớt một mình xuống dòng cuối** (mọi đoạn text, mọi màn hình): mọi chuỗi hiển thị nhiều chữ đi qua helper `noOrphan()` trong `lib/typography.ts` (nối 2 chữ cuối bằng khoảng trắng không ngắt), và CSS toàn cục đã đặt `text-wrap: pretty` cho đoạn văn, `text-wrap: balance` cho tiêu đề — không được xoá.
- **Style theo section** đã chốt ở REQUIREMENTS 7.5 (Soft UI Evolution cho thành phần, Editorial chỉ ở Hero + F5, Combo cưới kiểu banner ưu đãi (v1.6), Inclusive làm nền). Không thêm Aurora/Clay/Neumorphism/3D, không đếm ngược hay "sắp hết mẫu". Tuân thủ bảng **"Tránh dấu hiệu AI slop"** ở 7.5: không eyebrow trên tiêu đề, không lặp thẻ số liệu, không hoạ tiết bay/xoay, không kính mờ, không em-dash trong câu hiển thị.
- **Tương phản** theo REQUIREMENTS 7.6: vàng không làm chữ/icon; chữ trên vàng là `ink`, trên son là trắng; `cloud` chỉ trang trí; chip chưa chọn và ô input viền `muted/70`; sao đánh giá màu `primary` hoặc trắng.
- **Thông tin không chỉ truyền bằng màu:** size còn phải có dòng chữ (`formatSizes()` trong `data/catalog.ts`); lỗi form có chữ + icon.
- Bóng/bo góc/nhấn dùng tiện ích chung trong `globals.css`: `shadow-soft-sm`, `shadow-soft`, class `.press` (co 0.97 khi nhấn, 100ms). Chữ nội dung ≥ 16px, nhãn phụ ≥ 12px.
- **Không có khoảng trống thừa trên màn hình lớn:** nền section luôn phủ full chiều ngang; nội dung dùng class `.container-site` (giãn theo màn hình tới 1680px); ảnh dùng `fill` + `object-cover` để lấp đầy khung, không để khung rỗng.
- Đảm bảo tương phản chữ/nền đạt WCAG AA (≥ 4.5:1 cho chữ thường). Chữ trên nền pastel dùng `--color-ink`, không dùng chữ trắng.
- **Font phải có subset `vietnamese`** (`next/font/google`, `subsets: ['latin', 'vietnamese']`). Kiểm tra hiển thị đúng các chữ: "Việt phục, Cổ phục, Cưới hỏi, Ưu đãi, Đặt lịch". Xoá `font-family: Arial...` trong `body` khi đã gắn font chính.
- Animation: dùng các tiện ích có sẵn trong `globals.css` (`data-reveal`, `.reveal-zoom`, `.lightbox-fade`). Thư viện animation duy nhất được phép: **`motion`** (`motion/react`), hiện chỉ dùng trong `components/ui/card-hand-gallery.tsx` (catalog tab nhóm); riêng hiệu ứng chữ WebGL của Hero (`components/ui/warp-text.tsx`) dùng thêm **`ogl`** (REQUIREMENTS v1.15). Không thêm thư viện animation khác nếu chưa hỏi. Luôn tôn trọng `prefers-reduced-motion` (đã có sẵn, không được xoá).
- **Modal / xem ảnh lớn đang mở → khoá cuộn trang** bằng hook `useScrollLock()` trong `lib/use-scroll-lock.ts` (khoá trên `<html>`, không dùng `document.body.style.overflow` vì `html` có `overflow-x: clip`). Modal render qua `createPortal(..., document.body)` để không bị phần tử nào trong section đè lên.
- CTA chính "Đặt lịch thử đồ" + nút Gọi/Zalo phải **luôn dễ thấy trên điện thoại** (thanh cố định dưới màn hình hoặc nút nổi). Vùng chạm ≥ 44×44px.

## R6. Kỹ thuật & code

- Stack cố định: **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4 + Ant Design 6**. Không thêm thư viện UI/CSS khác khi chưa hỏi.
- Thứ tự layer CSS `theme, base, antd, components, utilities` trong `globals.css` phải giữ nguyên (để Tailwind đè được antd).
- Ưu tiên **Server Components**. Chỉ đặt `'use client'` ở component lá cần state/sự kiện (bộ lọc catalog, form, lightbox). `app/page.tsx` hiện đang `'use client'` — chuyển thành Server Component khi dựng trang thật.
- Ảnh dùng `next/image` với `alt` tiếng Việt mô tả mẫu, có `sizes` hợp lý; Next 16: dùng `preload` thay cho `priority` (đã deprecated). Ảnh **gốc** để ở `public/images/library/` (không sửa); ảnh **dùng trên web** sinh bằng `node scripts/prepare-images.mjs` vào `public/images/<nhom>/` (webp, cạnh dài ≤ 1600px, tên không dấu). Thêm/đổi ảnh → sửa danh sách `JOBS` trong script rồi chạy lại, không chép tay. Import tĩnh ảnh để có sẵn width/height và ảnh mờ khi tải.
- Component đặt trong `components/` (dùng chung) hoặc `app/<route>/_components/` (riêng một trang). Tên file component dạng `PascalCase.tsx`. Ngoại lệ: component giao diện nguyên khối lấy từ ngoài (kiểu shadcn) đặt ở `components/ui/` với tên `kebab-case.tsx`, dùng `cn()` trong `lib/utils.ts`; khi chép vào phải đổi màu sang token dự án (không dùng token shadcn như `muted-foreground`, `border`, `ring`) và dùng `next/image`. Không chạy `shadcn init` (sẽ ghi đè token trong `globals.css`).
- Tên biến/hàm/file code bằng **tiếng Anh**; nội dung hiển thị bằng **tiếng Việt có dấu**; comment được viết tiếng Việt.
- Không để `console.log`, code chết, `any` không cần thiết. TypeScript strict, `npm run lint` sạch.

## R7. Định tuyến & SEO

- Giai đoạn 1: một trang `/` với các anchor `#bo-suu-tap`, `#combo-cuoi`, `#uu-dai-tet`, `#khach-hang`, `#dat-lich`, `#ban-do`. Trang con (`/bo-suu-tap`, `/combo-cuoi`, `/uu-dai-tet`, `/dat-lich`) chỉ làm ở giai đoạn sau; **không link tới route chưa tồn tại**. Thêm route mới → ghi vào REQUIREMENTS A11.
- `app/layout.tsx`: `lang="vi"`; `metadata` đúng tên tiệm (hiện đang để sai là "Booking Homestay" — phải sửa); mỗi trang có `title` và `description` riêng bằng tiếng Việt, chứa từ khoá "thuê áo dài Biên Hòa" một cách tự nhiên.
- Thêm JSON-LD `LocalBusiness` chỉ với các trường có thật (tên, SĐT, link Maps/Facebook, aggregateRating 5.0/560 từ Google). Không điền địa chỉ/giờ mở cửa chưa có.
- Bản đồ: nhúng Google Maps theo `cid` trong REQUIREMENTS, có `loading="lazy"` và `title`; kèm nút "Mở Google Maps".

## R8. Link liên hệ chuẩn

- Gọi: `tel:0562108108`
- Zalo: `https://zalo.me/0562108108`
- Facebook: link trong REQUIREMENTS mục 2
- Link ra ngoài dùng `target="_blank" rel="noopener noreferrer"`.

## R9. Bảo mật & dữ liệu cá nhân

- Không commit `.env*`, khoá API, dữ liệu khách hàng thật từ form.
- Dữ liệu form (họ tên, SĐT) không log ra console, không lưu vào localStorage.

## R10. Definition of Done (kiểm trước khi báo xong)

- [ ] Đúng yêu cầu trong REQUIREMENTS; nếu có thay đổi yêu cầu thì REQUIREMENTS đã được cập nhật + ghi Lịch sử thay đổi.
- [ ] Không vi phạm R2 (không có nội dung bịa trình bày như thật).
- [ ] Dữ liệu lấy từ `lib/` / `data/`, không hardcode (R3).
- [ ] Hiển thị ổn ở 360px và desktop, chữ tiếng Việt đúng font.
- [ ] Màu chỉ dùng token (R5).
- [ ] `npm run lint` và `npm run build` không lỗi.
- [ ] Báo lại cho người dùng: đã làm gì, giả định nào đã dùng, câu hỏi mở nào còn ảnh hưởng.
