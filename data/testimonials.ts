import type { StaticImageData } from 'next/image'

import k01 from '@/public/images/khach/khach-01.webp'
import k02 from '@/public/images/khach/khach-02.webp'
import k03 from '@/public/images/khach/khach-03.webp'
import k04 from '@/public/images/khach/khach-04.webp'
import k05 from '@/public/images/khach/khach-05.webp'
import k08 from '@/public/images/khach/khach-08.webp'

export type CustomerPhoto = { src: StaticImageData; alt: string }

// Ảnh lấy từ kho ảnh tiệm gửi (public/images/library).
export const customerPhotos: CustomerPhoto[] = [
  { src: k01, alt: 'Cặp dâu rể mặc áo dài hồng phấn trong lễ gia tiên' },
  { src: k02, alt: 'Nhóm bê quả áo dài hồng cùng cô dâu áo dài đỏ' },
  { src: k03, alt: 'Hai bạn nữ mặc áo dài cách tân hồng và xanh dạo phố' },
  { src: k04, alt: 'Cặp đôi mặc áo tấc kem chụp ảnh cưới' },
  { src: k05, alt: 'Cặp đôi mặc áo dài giữa sân phơi nhang đỏ' },
  { src: k08, alt: 'Nhóm bê quả áo dài hồng trước nhà trai' },
]

// TODO(DEV114): chưa có lời feedback thật được phép đăng (REQUIREMENTS Q12, A14).
// Không viết lời đánh giá giả — khi có, thêm vào đây và hiển thị trong CustomersSection.
export const customerQuotes: { quote: string; author: string; source: 'Google' | 'Facebook' }[] = []
