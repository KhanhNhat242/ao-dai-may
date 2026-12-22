import type { StaticImageData } from 'next/image'

import k01 from '@/public/images/khach/khach-01.webp'
import k02 from '@/public/images/khach/khach-02.webp'
import k03 from '@/public/images/khach/khach-03.webp'
import k04 from '@/public/images/khach/khach-04.webp'
import k05 from '@/public/images/khach/khach-05.webp'
import k06 from '@/public/images/khach/khach-06.webp'
import k07 from '@/public/images/khach/khach-07.webp'
import k08 from '@/public/images/khach/khach-08.webp'
import k09 from '@/public/images/khach/khach-09.webp'

export type CustomerPhoto = { src: StaticImageData; alt: string }

// Ảnh lấy từ kho ảnh tiệm gửi (public/images/library).
export const customerPhotos: CustomerPhoto[] = [
  { src: k01, alt: 'Cặp dâu rể mặc áo dài hồng phấn trong lễ gia tiên' },
  { src: k02, alt: 'Nhóm bê quả áo dài hồng cùng cô dâu áo dài đỏ' },
  { src: k03, alt: 'Hai bạn nữ mặc áo dài cách tân hồng và xanh dạo phố' },
  { src: k04, alt: 'Cặp đôi mặc áo tấc kem chụp ảnh cưới' },
  { src: k05, alt: 'Cặp đôi mặc áo dài giữa sân phơi nhang đỏ' },
  { src: k08, alt: 'Nhóm bê quả áo dài hồng trước nhà trai' },
  { src: k06, alt: 'Cặp đôi mặc áo tấc kem dắt tay bên hiên nhà gỗ cổ' },
  { src: k07, alt: 'Hai bạn nữ mặc áo dài hồng và xanh ngọc bên khung cửa gỗ' },
  { src: k09, alt: 'Cô dâu áo dài đỏ cùng nhóm bê quả áo dài hồng trước cổng hoa cưới' },
]

export type CustomerQuote = {
  quote: string
  /** tên hiển thị trên Facebook, chép nguyên văn */
  author: string
  source: 'Facebook'
}

// Lời đề xuất thật trên Facebook Page của tiệm (REQUIREMENTS A14), người dùng cung cấp ảnh chụp ngày 22/12/2026.
// Giữ NGUYÊN VĂN, kể cả lỗi gõ và emoji. Không thêm / sửa / viết lời đánh giá mới.
export const customerQuotes: CustomerQuote[] = [
  { author: 'Thu Hiền', quote: 'Áo dài rất mới ạ , em hài lòng cho shop 100d', source: 'Facebook' },
  { author: 'Mai Thư', quote: 'áo dài nhiều mẫu đẹp nv vui vẻ nhiệt tình', source: 'Facebook' },
  { author: 'Minh Thúyy', quote: 'áo dài đẹp, nhân viên hỗ trợ nhiệt tình', source: 'Facebook' },
  { author: 'Võ Ngọc Trâm', quote: 'Đồ xinh. Thái độ nhân viên dễ thương', source: 'Facebook' },
  { author: 'Võ Thị Kim Chi', quote: 'Thái độ nv nhiệt tình , đồ siêu đẹp', source: 'Facebook' },
  { author: 'Lê Gia Chấn', quote: 'Đẹp,đa dạng mẫu, giá hợp lý', source: 'Facebook' },
  { author: 'Phúc Lợi', quote: 'Okee lắm nha mua giùm cho ẻm', source: 'Facebook' },
  { author: 'Ng Ngọc NhưÝ', quote: 'Áo dài nhiều mẫu mã đẹp ..', source: 'Facebook' },
  { author: 'Trang Thụy', quote: 'Áo đẹp nhiều size, mẫu mã, nv nhiệt tình dễ thương', source: 'Facebook' },
  { author: 'Bạch Dương', quote: 'shop nhiều đồ giá hạt dẻ nhân viên siêu nhiệt tình dễ thương ạ 😌😍🥰😘😍💋', source: 'Facebook' },
  { author: 'Quỳnh Như', quote: 'Đồ của shop đẹp , xinh , rẻ phụ kiện làm theo đẹp 🤩 5 ⭐', source: 'Facebook' },
  { author: 'Vu Linh', quote: 'dịch vụ OK nha, mọi người có thể thử', source: 'Facebook' },
  { author: 'Huy Nguyễn', quote: 'Đồ siêu đẹp nhenn. Nhân viên dễ thương', source: 'Facebook' },
  { author: 'Phương Trang', quote: 'shop 10 điểm , nhân viên phục vụ tư vấn nhiệt tình ,đồ đẹp', source: 'Facebook' },
  { author: 'Hà Linh', quote: 'thuê siêu xinh nhiều mẫu lắm', source: 'Facebook' },
]
