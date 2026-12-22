// Ưu đãi — đúng nội dung REQUIREMENTS mục 4. Không thêm giá/ngày chưa có (Q5, Q6).

export const OFFER_CODES = {
  combo: 'COMBO-CUOI',
  tet: 'UU-DAI-TET',
  consult: 'TU-VAN',
} as const

export const weddingCombo = {
  code: OFFER_CODES.combo,
  label: 'Combo cưới hỏi 2 triệu',
  price: '2 triệu',
  priceFull: '2.000.000đ',
  items: [
    { qty: '1', text: 'cặp áo dài dâu rể' },
    { qty: '2', text: 'áo dài bà sui' },
    { qty: '12', text: 'áo dài bê quả nam nữ' },
  ],
  // A4: hiểu là quà tặng kèm combo — chờ xác nhận (Q5)
  gift: 'Tặng phí thuê 1 phụ kiện mỗi bộ, giữ\u00A0đồ 3–4 ngày',
} as const

export const tetOffer = {
  code: OFFER_CODES.tet,
  label: 'Ưu đãi thuê Tết 7 ngày',
  headline: 'Thuê 7 ngày chỉ tính tiền 1 ngày',
  note: 'Có đặt lịch giữ mẫu trước',
} as const

// Các lựa chọn ngoài catalog cho ô "Mã mẫu" (REQUIREMENTS A12)
export const extraBookingOptions = [
  { value: OFFER_CODES.combo, label: weddingCombo.label },
  { value: OFFER_CODES.tet, label: tetOffer.label },
  { value: OFFER_CODES.consult, label: 'Chưa chọn – nhờ tư vấn' },
] as const
