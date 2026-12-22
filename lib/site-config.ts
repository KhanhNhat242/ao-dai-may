// Nguồn dữ liệu duy nhất về thông tin tiệm (rule R3). Chỉ chứa thông tin có trong docs/REQUIREMENTS.md.

const PHONE = '0562108108'
const MAPS_CID = '8794121928914930072'

export const siteConfig = {
  name: 'Áo dài Mây',
  fullName: 'Áo dài Mây - Cho thuê áo dài, Việt phục Biên Hòa',
  tagline: 'Cho thuê áo dài & Việt phục Biên Hòa',
  area: 'Biên Hòa, Đồng Nai',
  nearbyAreas: ['Trảng Dài', 'Tân Phong', 'Hố Nai'],
  phone: PHONE,
  phoneDisplay: '0562 108 108',
  phoneHref: `tel:${PHONE}`,
  zaloHref: `https://zalo.me/${PHONE}`,
  facebookHref: 'https://www.facebook.com/profile.php?id=61551745543477',
  // Tab đánh giá / đề xuất của Facebook Page (đọc lời đề xuất gốc)
  facebookReviewsHref: 'https://www.facebook.com/profile.php?id=61551745543477&sk=reviews',
  mapsHref: `https://www.google.com/maps?cid=${MAPS_CID}`,
  mapsEmbedSrc: `https://maps.google.com/maps?cid=${MAPS_CID}&hl=vi&output=embed`,
  sizeRange: 'S–5XL',
} as const

// Số liệu uy tín — đúng nguyên văn REQUIREMENTS mục 6, không làm tròn.
export const trustStats = {
  googleRating: '5,0',
  googleReviews: 560,
  facebookFollowers: '17K',
  facebookRecommend: '100%',
  facebookReviews: 393,
} as const

export const navItems = [
  { href: '#bo-suu-tap', label: 'Bộ sưu tập' },
  { href: '#combo-cuoi', label: 'Combo cưới' },
  { href: '#uu-dai-tet', label: 'Ưu đãi Tết' },
  { href: '#dat-lich', label: 'Đặt lịch' },
] as const
