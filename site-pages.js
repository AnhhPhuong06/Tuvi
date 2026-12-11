export const SITE_URL = 'https://anhhphuong06.github.io/Tuvi/';

export const homePage = {
  slug: '',
  title: 'Trang chủ',
  seoTitle: 'Huyền Các · Xem tử vi, Tarot và lịch âm dương',
  description: 'Xem tử vi theo ngày sinh, tra tuổi hợp của hai người, rút bài Tarot và đối chiếu ngày âm dương theo lịch Việt Nam tại Huyền Các.',
};

export const categories = [
  {
    kind: 'life',
    slug: 'tu-vi-tron-doi',
    title: 'Tử vi trọn đời',
    text: 'Tìm hiểu tính cách, công việc và tình duyên qua năm sinh của bạn.',
    note: 'Theo ngày sinh dương lịch',
    icon: 'compass',
    seoTitle: 'Tử vi trọn đời theo ngày sinh · Huyền Các',
    description: 'Nhập ngày sinh dương lịch để biết ngày âm, năm Can Chi và con giáp của bạn. Đọc luận giải về tính cách, công việc và tình cảm theo tuổi.',
  },
  {
    kind: 'daily',
    slug: 'tu-vi-hang-ngay',
    title: 'Tử vi hằng ngày',
    text: 'Khám phá vận trình trong ngày dành riêng cho 12 con giáp.',
    note: 'Chọn tuổi và ngày xem',
    icon: 'sun',
    seoTitle: 'Tử vi hằng ngày của 12 con giáp · Huyền Các',
    description: 'Chọn con giáp và ngày muốn xem để đọc tử vi trong ngày về công việc, tình cảm, kèm gợi ý màu sắc và con số dành cho tuổi của bạn.',
  },
  {
    kind: 'match',
    slug: 'xem-tuoi-hop',
    title: 'Xem tuổi hợp',
    text: 'Khám phá sự hòa hợp của hai người theo tuổi và địa chi.',
    note: 'Theo năm sinh âm lịch',
    icon: 'heart',
    seoTitle: 'Xem tuổi hợp của hai người theo năm sinh âm lịch · Huyền Các',
    description: 'Nhập năm sinh âm lịch của hai người để đối chiếu con giáp và tìm hiểu sự hòa hợp theo địa chi, cùng gợi ý trò chuyện và đồng hành.',
  },
  {
    kind: 'calendar',
    slug: 'lich-am-duong',
    title: 'Lịch âm dương',
    text: 'Đối chiếu ngày âm, ngày dương và tra cứu Can Chi mỗi ngày.',
    note: 'Lịch Việt Nam · UTC+7',
    icon: 'calendar',
    seoTitle: 'Lịch âm dương Việt Nam · Tra ngày âm và Can Chi | Huyền Các',
    description: 'Xem lịch âm hôm nay hoặc chọn một ngày từ năm 1900 đến 2100. Tra ngày âm, tháng nhuận và Can Chi của ngày, tháng, năm theo múi giờ Việt Nam.',
  },
  {
    kind: 'tarot',
    slug: 'xem-tarot',
    title: 'Xem Tarot',
    text: 'Chọn lá bài, khám phá ý nghĩa hình vẽ và liên hệ với một câu hỏi của bạn.',
    note: 'Có hướng dẫn cho người mới',
    icon: 'tarot',
    seoTitle: 'Xem Tarot online · Rút một lá hoặc trải ba lá | Huyền Các',
    description: 'Rút bài hoặc tra ý nghĩa 22 lá Tarot Ẩn chính theo tên. Tìm hiểu hình vẽ, cách đọc từng lá trong công việc, tình cảm và vị trí của lá trong trải ba lá.',
  },
];

export const publicPages = [homePage, ...categories];

export function canonicalUrl(slug = '') {
  return new URL(slug ? slug + '/' : '', SITE_URL).href;
}
