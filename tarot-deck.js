// Rider–Waite–Smith tarot, Pamela Colman Smith, 1910 (public domain).
// The numbered WebP files are resized from the matching "RWS Tarot 1910" scans:
// https://commons.wikimedia.org/wiki/Category:Rider-Waite_tarot_deck
const images = import.meta.glob('./assets/tarot/*.webp', {
  eager: true,
  import: 'default',
  query: '?url',
});

const cards = [
  {
    name: 'Kẻ Khờ', english: 'The Fool',
    meaning: 'Người lữ hành mang theo một túi hành lý nhỏ khi bước tới mép vực. Lá bài gợi sự háo hức của lần đầu thử sức, cùng khoảnh khắc nhìn lại chỗ mình sắp đặt chân.',
    reflection: 'Bạn có thể thử một điều mới ở quy mô nhỏ đến mức nào ngay hôm nay?',
  },
  {
    name: 'Pháp Sư', english: 'The Magician',
    meaning: 'Trên bàn của Pháp Sư đã có đủ bốn biểu tượng của bộ bài. Có thể bạn cũng đang sở hữu một kỹ năng, một công cụ hoặc một mối quen biết đủ để bắt đầu công việc còn dang dở.',
    reflection: 'Trong những gì đang có sẵn, bạn sẽ chọn dùng thứ gì đầu tiên?',
  },
  {
    name: 'Nữ Tư Tế', english: 'The High Priestess',
    meaning: 'Nữ Tư Tế ngồi giữa hai cây cột, cuộn sách hé mở trong tay. Hình ảnh ấy dành chỗ cho cảm nhận còn khó gọi tên và những điều bạn muốn quan sát thêm.',
    reflection: 'Điều gì gần đây khiến bạn chần chừ dù mọi người đều bảo là ổn?',
  },
  {
    name: 'Hoàng Hậu', english: 'The Empress',
    meaning: 'Lúa chín dưới chân Hoàng Hậu gợi đến thành quả của nhiều ngày chăm chút. Lá bài hướng sự chú ý về những nhu cầu rất cụ thể như bữa ăn, khoảng nghỉ và một lời hỏi thăm.',
    reflection: 'Hôm nay, bạn muốn chăm sóc bản thân hoặc một người thân bằng việc nhỏ nào?',
  },
  {
    name: 'Hoàng Đế', english: 'The Emperor',
    meaning: 'Chiếc ngai đá vững chãi của Hoàng Đế gợi về trật tự và trách nhiệm. Khi nhiều việc cùng đòi hỏi sự chú ý, một giới hạn rõ ràng có thể giúp bạn giữ đúng lời đã hứa.',
    reflection: 'Bạn cần dành riêng khoảng thời gian nào cho việc quan trọng nhất?',
  },
  {
    name: 'Giáo Hoàng', english: 'The Hierophant',
    meaning: 'Hai người học trò ngồi trước vị thầy. Lá bài gợi đến điều ta nhận được từ người đi trước và cơ hội tự tìm hiểu vì sao một nếp quen được truyền qua nhiều thế hệ.',
    reflection: 'Bạn muốn hỏi ai về một điều họ đã học được qua trải nghiệm?',
  },
  {
    name: 'Tình Nhân', english: 'The Lovers',
    meaning: 'Hai nhân vật cùng đứng dưới đôi cánh thiên thần. Lá bài nói về sự gắn kết và những lựa chọn bộc lộ điều mỗi người thật sự coi trọng.',
    reflection: 'Trong một mối quan hệ quan trọng, bạn muốn nói rõ mong muốn nào của mình?',
  },
  {
    name: 'Cỗ Xe', english: 'The Chariot',
    meaning: 'Trước cỗ xe là hai nhân sư khác màu. Hình ảnh ấy gợi tình huống bạn có nhiều động lực cùng lúc và cần chọn một đích đến đủ rõ để bắt đầu đi.',
    reflection: 'Đến cuối tuần, dấu hiệu cụ thể nào sẽ cho bạn biết mình đã tiến thêm một bước?',
  },
  {
    name: 'Sức Mạnh', english: 'Strength',
    meaning: 'Người phụ nữ đặt tay lên hàm sư tử với vẻ bình thản. Sức mạnh ở đây thể hiện qua cách bạn đối xử kiên nhẫn với một cảm xúc đang dâng cao.',
    reflection: 'Nếu được dừng một nhịp trước khi trả lời, bạn muốn nói câu gì?',
  },
  {
    name: 'Ẩn Sĩ', english: 'The Hermit',
    meaning: 'Chiếc đèn của Ẩn Sĩ chỉ soi sáng một đoạn đường ngắn. Đôi khi một buổi đi bộ hay vài dòng viết riêng cũng đủ để nghe rõ ý nghĩ của mình.',
    reflection: 'Khi có mười phút yên tĩnh, câu hỏi nào bạn muốn ngồi lại cùng?',
  },
  {
    name: 'Bánh Xe Số Phận', english: 'Wheel of Fortune',
    meaning: 'Bánh xe đang xoay giữa những hình ảnh chuyển động và đứng yên. Lá bài gợi những thay đổi của hoàn cảnh và phần việc bạn vẫn có thể chủ động lựa chọn.',
    reflection: 'Trong một việc vừa đổi khác, phần nào còn nằm trong tay bạn?',
  },
  {
    name: 'Công Lý', english: 'Justice',
    meaning: 'Một tay cầm cân, một tay cầm kiếm, Công Lý nhắc đến cả việc cân nhắc lẫn quyết định. Trước một lựa chọn có ảnh hưởng đến người khác, hãy thử lắng nghe thêm một phía.',
    reflection: 'Bạn còn thiếu thông tin hoặc góc nhìn của ai trước khi quyết định?',
  },
  {
    name: 'Người Treo Ngược', english: 'The Hanged Man',
    meaning: 'Nhân vật treo mình bằng một chân, nét mặt thư thái. Một tình huống tạm chững lại có thể cho bạn cơ hội đổi cách nhìn trước khi tiếp tục.',
    reflection: 'Một người đứng ngoài câu chuyện có thể nhận ra điều gì bạn đã bỏ sót?',
  },
  {
    name: 'Cái Chết', english: 'Death',
    meaning: 'Phía chân trời sau đoàn kỵ mã, mặt trời đang ló lên. Lá bài tượng trưng cho sự khép lại của một giai đoạn và khoảng trống dần mở ra khi bạn sẵn lòng buông một điều cũ.',
    reflection: 'Thói quen nào từng giúp ích cho bạn và giờ đã đến lúc cho nó nghỉ?',
  },
  {
    name: 'Tiết Chế', english: 'Temperance',
    meaning: 'Thiên thần rót nước giữa hai chiếc cốc, một chân chạm đất và một chân chạm nước. Hình ảnh này gợi cách thử từng chút để tìm nhịp sinh hoạt vừa sức.',
    reflection: 'Bạn muốn chuyển bớt chút thời gian từ việc nào sang việc nào?',
  },
  {
    name: 'Ác Quỷ', english: 'The Devil',
    meaning: 'Những sợi xích quanh cổ hai nhân vật trông khá lỏng. Lá bài mời bạn nhìn vào một thói quen cứ lặp lại và nhận diện khoảnh khắc mình còn có thể chọn cách khác.',
    reflection: 'Lần tới khi thói quen ấy xuất hiện, bạn muốn thử thay đổi điều gì đầu tiên?',
  },
  {
    name: 'Tòa Tháp', english: 'The Tower',
    meaning: 'Tia sét đánh bật vương miện khỏi ngọn tháp. Khi một kế hoạch đã thay đổi bất ngờ, lá bài gợi lời mời nhìn lại nền tảng và tìm một điểm tựa cụ thể.',
    reflection: 'Ai hoặc điều gì thường giúp bạn vững lại khi mọi việc lệch khỏi dự tính?',
  },
  {
    name: 'Ngôi Sao', english: 'The Star',
    meaning: 'Dưới bầu trời sao, dòng nước từ hai chiếc bình trở về với đất và hồ. Lá bài gợi sự hồi phục qua những việc nhỏ nuôi dưỡng niềm hy vọng mỗi ngày.',
    reflection: 'Khoảnh khắc gần đây nhất khiến bạn thấy nhẹ lòng là khi nào?',
  },
  {
    name: 'Mặt Trăng', english: 'The Moon',
    meaning: 'Con đường dưới trăng uốn quanh rồi khuất sau những ngọn đồi. Khi sự việc còn mờ nhạt, việc gọi tên cảm xúc và kiểm tra lại một chi tiết có thể giúp bạn định hướng.',
    reflection: 'Trong điều đang khiến bạn băn khoăn, đâu là chuyện bạn đã tận mắt thấy?',
  },
  {
    name: 'Mặt Trời', english: 'The Sun',
    meaning: 'Đứa trẻ trên lưng ngựa trắng đi ngang những bông hướng dương. Lá bài gợi niềm vui hồn nhiên khi được nhìn nhận và tự do chia sẻ điều mình yêu thích.',
    reflection: 'Bạn muốn cùng ai ăn mừng một thành quả dù rất nhỏ trong tuần này?',
  },
  {
    name: 'Phán Xét', english: 'Judgement',
    meaning: 'Tiếng kèn vang lên, những nhân vật trong tranh cùng ngước nhìn. Lá bài gợi dịp nhìn lại một chặng đường và chọn cách đáp lời bằng kinh nghiệm của mình hôm nay.',
    reflection: 'Nếu được làm lại một việc quen thuộc, bạn sẽ mang theo bài học nào?',
  },
  {
    name: 'Thế Giới', english: 'The World',
    meaning: 'Nhân vật đang múa trong vòng lá xanh khép kín. Hình ảnh ấy gợi một chặng đường đã trọn vẹn và niềm vui nhìn lại những điều ta học được trên đường đi.',
    reflection: 'Bạn muốn ghi lại hoặc nói lời cảm ơn về điều gì khi khép lại chặng này?',
  },
];

export const TAROT_DECK = cards.map((card, id) => ({
  id,
  ...card,
  image: images['./assets/tarot/' + String(id).padStart(2, '0') + '.webp'],
}));
