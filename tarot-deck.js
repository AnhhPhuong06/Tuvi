import { CARD_MEANINGS } from './tarot-card-meanings.js';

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
    example: 'Bạn tò mò muốn học làm gốm. Đăng ký một buổi nặn thử cho bạn cơ hội chạm đất sét, làm chiếc cốc đầu tay rồi mới quyết định có theo học lâu dài hay không.',
    meaning: 'Người lữ hành mang theo một túi hành lý nhỏ khi bước tới mép vực. Lá bài gợi sự háo hức của lần đầu thử sức, cùng khoảnh khắc nhìn lại chỗ mình sắp đặt chân.',
    reflection: 'Bạn có thể thử một điều mới ở quy mô nhỏ đến mức nào ngay hôm nay?',
  },
  {
    name: 'Pháp Sư', english: 'The Magician',
    example: 'Bạn muốn quay video dạy nấu món trứng kho của nhà mình. Chiếc điện thoại, khung cửa sổ có nắng và công thức bạn đã quen tay là đủ cho lần quay đầu.',
    meaning: 'Trên bàn của Pháp Sư có cây gậy, chiếc cốc, thanh kiếm và đồng xu. Những món đồ bày sẵn gợi ý bạn thử nhìn quanh xem mình đang có kỹ năng và công cụ nào để bắt đầu việc đang ấp ủ.',
    reflection: 'Trong những gì đang có sẵn, bạn sẽ chọn dùng thứ gì đầu tiên?',
  },
  {
    name: 'Nữ Tư Tế', english: 'The High Priestess',
    example: 'Trong buổi chọn đề tài, bạn gật đầu cùng nhóm nhưng vẫn thấy lấn cấn. Viết ra điều khiến mình ngập ngừng giúp bạn nhận ra cả nhóm còn chưa thống nhất ai sẽ đi phỏng vấn.',
    meaning: 'Nữ Tư Tế ngồi giữa hai cây cột, cuộn sách hé mở trong tay. Hình ảnh ấy dành chỗ cho cảm nhận còn khó gọi tên và những điều bạn muốn quan sát thêm.',
    reflection: 'Điều gì gần đây khiến bạn chần chừ dù mọi người đều bảo là ổn?',
  },
  {
    name: 'Hoàng Hậu', english: 'The Empress',
    example: 'Em gái bạn đang ôn thi và thường bỏ dở bữa tối. Một hôm bạn nấu món em thích, dọn hai bát cơm rồi ngồi ăn cùng để em có một khoảng nghỉ.',
    meaning: 'Lúa chín dưới chân Hoàng Hậu gợi đến thành quả của nhiều ngày chăm chút. Lá bài hướng sự chú ý về những nhu cầu rất cụ thể như bữa ăn, khoảng nghỉ và một lời hỏi thăm.',
    reflection: 'Hôm nay, bạn muốn chăm sóc bản thân hoặc một người thân bằng việc nhỏ nào?',
  },
  {
    name: 'Hoàng Đế', english: 'The Emperor',
    example: 'Ba người ở chung nhà đều tưởng người khác đã trả tiền điện. Cả ba có thể thống nhất một người thanh toán, một ngày gửi tiền và ghi lại trên tờ lịch cạnh cửa.',
    meaning: 'Chiếc ngai đá vững chãi của Hoàng Đế gợi về trật tự và trách nhiệm. Khi nhiều việc cùng đòi hỏi sự chú ý, một giới hạn rõ ràng có thể giúp bạn giữ đúng lời đã hứa.',
    reflection: 'Bạn cần dành riêng khoảng thời gian nào cho việc quan trọng nhất?',
  },
  {
    name: 'Giáo Hoàng', english: 'The Hierophant',
    example: 'Bà vẫn buộc bánh chưng bằng lạt mỗi dịp Tết. Ngồi cạnh bà, bạn vừa học cách canh tay cho bánh vuông, vừa nghe được câu chuyện về cái khuôn gỗ cũ.',
    meaning: 'Hai người học trò ngồi trước vị thầy. Lá bài gợi đến điều ta nhận được từ người đi trước và cơ hội tự tìm hiểu vì sao một nếp quen được truyền qua nhiều thế hệ.',
    reflection: 'Bạn muốn hỏi ai về một điều họ đã học được qua trải nghiệm?',
  },
  {
    name: 'Tình Nhân', english: 'The Lovers',
    example: 'Một người muốn về quê ở gần cha mẹ, người kia muốn ở lại thành phố để theo nghề. Trước khi chọn nơi sống, hai người có thể kể cho nhau nghe điều mình mong giữ gìn nhất.',
    meaning: 'Hai nhân vật cùng đứng dưới đôi cánh thiên thần. Lá bài nói về sự gắn kết và những lựa chọn bộc lộ điều mỗi người thật sự coi trọng.',
    reflection: 'Trong một mối quan hệ quan trọng, bạn muốn nói rõ mong muốn nào của mình?',
  },
  {
    name: 'Cỗ Xe', english: 'The Chariot',
    example: 'Bạn vừa nhận lịch thi giữa kỳ vừa muốn tập cho một buổi biểu diễn. Đặt giờ tập cùng ban nhạc trước rồi chia phần ôn thi vào những tối còn lại giúp cả hai việc cùng tiến.',
    meaning: 'Trước cỗ xe là hai nhân sư khác màu. Hình ảnh ấy gợi tình huống bạn có nhiều động lực cùng lúc và cần chọn một đích đến đủ rõ để bắt đầu đi.',
    reflection: 'Đến cuối tuần, dấu hiệu cụ thể nào sẽ cho bạn biết mình đã tiến thêm một bước?',
  },
  {
    name: 'Sức Mạnh', english: 'Strength',
    example: 'Một đồng nghiệp ngắt lời giữa lúc bạn trình bày. Bạn chờ họ nói xong rồi bình tĩnh xin thêm một phút để nói trọn ý mình.',
    meaning: 'Người phụ nữ đặt tay lên hàm sư tử với vẻ bình thản. Sức mạnh ở đây thể hiện qua cách bạn đối xử kiên nhẫn với một cảm xúc đang dâng cao.',
    reflection: 'Nếu được dừng một nhịp trước khi trả lời, bạn muốn nói câu gì?',
  },
  {
    name: 'Ẩn Sĩ', english: 'The Hermit',
    example: 'Ba người bạn khuyên bạn chọn ba hướng nghề khác nhau. Buổi tối, bạn tắt thông báo và viết lại những phần việc từng khiến mình quên nhìn đồng hồ.',
    meaning: 'Chiếc đèn của Ẩn Sĩ chỉ soi sáng một đoạn đường ngắn. Đôi khi một buổi đi bộ hay vài dòng viết riêng cũng đủ để nghe rõ ý nghĩ của mình.',
    reflection: 'Khi có mười phút yên tĩnh, câu hỏi nào bạn muốn ngồi lại cùng?',
  },
  {
    name: 'Bánh Xe Số Phận', english: 'Wheel of Fortune',
    example: 'Cơn mưa bất chợt làm buổi dã ngoại phải dời lịch. Cả nhóm mang đồ ăn sang nhà một người bạn và vẫn có buổi chiều bên nhau.',
    meaning: 'Bánh xe ở giữa lá bài gợi đến những lúc hoàn cảnh xoay chuyển bất ngờ. Bạn có thể hình dung một kế hoạch gặp trở ngại và tự hỏi mình còn những cách nào khác để thực hiện điều mong muốn.',
    reflection: 'Trong một việc vừa đổi khác, phần nào còn nằm trong tay bạn?',
  },
  {
    name: 'Công Lý', english: 'Justice',
    example: 'Cuối chuyến đi, một người thắc mắc vì sao phần tiền mình phải góp cao hơn dự tính. Cả nhóm mở lại hóa đơn và cùng thống nhất cách tính cho người chỉ ở một đêm.',
    meaning: 'Một tay cầm cân, một tay cầm kiếm, Công Lý nhắc đến cả việc cân nhắc lẫn quyết định. Trước một lựa chọn có ảnh hưởng đến người khác, hãy thử lắng nghe thêm một phía.',
    reflection: 'Bạn còn thiếu thông tin hoặc góc nhìn của ai trước khi quyết định?',
  },
  {
    name: 'Người Treo Ngược', english: 'The Hanged Man',
    example: 'Bạn gửi nhiều lời mời họp mà ít người trả lời. Thử đặt mình vào người nhận, bạn nhận ra thư chưa ghi cuộc họp kéo dài bao lâu và vì sao họ cần tham gia.',
    meaning: 'Nhân vật treo mình bằng một chân, nét mặt thư thái. Một tình huống tạm chững lại có thể cho bạn cơ hội đổi cách nhìn trước khi tiếp tục.',
    reflection: 'Một người đứng ngoài câu chuyện có thể nhận ra điều gì bạn đã bỏ sót?',
  },
  {
    name: 'Cái Chết', english: 'Death',
    example: 'Khi chuyển khỏi căn phòng trọ đầu tiên, bạn dành một buổi đóng gói và tặng lại chiếc bàn cũ cho người mới đến. Việc trao lại chiếc chìa khóa giúp bạn thật sự khép lại những năm tháng ở đó.',
    meaning: 'Phía chân trời sau đoàn kỵ mã, mặt trời đang ló lên. Lá bài tượng trưng cho sự khép lại của một giai đoạn và khoảng trống dần mở ra khi bạn sẵn lòng buông một điều cũ.',
    reflection: 'Thói quen nào từng giúp ích cho bạn và giờ đã đến lúc cho nó nghỉ?',
  },
  {
    name: 'Tiết Chế', english: 'Temperance',
    example: 'Lịch học ngoại ngữ một giờ mỗi tối khiến bạn dễ bỏ buổi. Bạn thử dành mười lăm phút nghe một đoạn hội thoại sau bữa tối, rồi điều chỉnh khi đã quen nhịp.',
    meaning: 'Thiên thần rót nước giữa hai chiếc cốc, một chân chạm đất và một chân chạm nước. Hình ảnh này gợi cách thử từng chút để tìm nhịp sinh hoạt vừa sức.',
    reflection: 'Bạn muốn chuyển bớt chút thời gian từ việc nào sang việc nào?',
  },
  {
    name: 'Ác Quỷ', english: 'The Devil',
    example: 'Cứ chờ xe buýt là bạn mở ứng dụng mua sắm và dễ đặt những món mình ít dùng. Lần tới, bạn có thể lưu món đồ vào danh sách, đến cuối tuần mới xem lại có còn cần mua.',
    meaning: 'Những sợi xích quanh cổ hai nhân vật trông khá lỏng. Lá bài mời bạn nhìn vào một thói quen cứ lặp lại và nhận diện khoảnh khắc mình còn có thể chọn cách khác.',
    reflection: 'Lần tới khi thói quen ấy xuất hiện, bạn muốn thử thay đổi điều gì đầu tiên?',
  },
  {
    name: 'Tòa Tháp', english: 'The Tower',
    example: 'Địa điểm diễn kịch của lớp đột ngột đóng cửa trước giờ tập. Cả nhóm phải bỏ sơ đồ sân khấu cũ, hỏi mượn phòng sinh hoạt và tập lại cảnh mở màn cho vừa không gian mới.',
    meaning: 'Tia sét đánh bật vương miện khỏi ngọn tháp. Hình ảnh ấy gợi cảm giác hụt hẫng khi thứ ta vẫn tin là vững chắc bỗng đổi khác. Bước đầu có thể là kiểm tra xem việc gì cần thu xếp ngay và ai có thể giúp.',
    reflection: 'Ai hoặc điều gì thường giúp bạn vững lại khi mọi việc lệch khỏi dự tính?',
  },
  {
    name: 'Ngôi Sao', english: 'The Star',
    example: 'Sau vài lần xin việc chưa thành, bạn đọc lại lời cảm ơn của người từng được mình hướng dẫn. Kỷ niệm ấy giúp bạn nhớ ra một thế mạnh cụ thể để kể trong lá thư ứng tuyển tiếp theo.',
    meaning: 'Dưới bầu trời sao, dòng nước từ hai chiếc bình trở về với đất và hồ. Lá bài gợi sự hồi phục qua những việc nhỏ nuôi dưỡng niềm hy vọng mỗi ngày.',
    reflection: 'Khoảnh khắc gần đây nhất khiến bạn thấy nhẹ lòng là khi nào?',
  },
  {
    name: 'Mặt Trăng', english: 'The Moon',
    example: 'Một tin nhắn chỉ vỏn vẹn chữ “ừ” làm bạn băn khoăn cả chiều. Thay vì đoán giọng điệu qua màn hình, bạn có thể hỏi người bạn ấy có tiện gọi điện vài phút không.',
    meaning: 'Con đường dưới trăng uốn quanh rồi khuất sau những ngọn đồi. Khi sự việc còn mờ nhạt, việc gọi tên cảm xúc và kiểm tra lại một chi tiết có thể giúp bạn định hướng.',
    reflection: 'Trong điều đang khiến bạn băn khoăn, đâu là chuyện bạn đã tận mắt thấy?',
  },
  {
    name: 'Mặt Trời', english: 'The Sun',
    example: 'Cuối cùng bạn đã bơi hết một chiều dài bể. Bạn kể ngay cho người bạn từng đứng ở thành bể động viên mình buổi đầu và hẹn hôm sau cùng đi bơi.',
    meaning: 'Đứa trẻ trên lưng ngựa trắng đi ngang những bông hướng dương. Lá bài gợi niềm vui hồn nhiên khi được nhìn nhận và tự do chia sẻ điều mình yêu thích.',
    reflection: 'Bạn muốn cùng ai ăn mừng một thành quả dù rất nhỏ trong tuần này?',
  },
  {
    name: 'Phán Xét', english: 'Judgement',
    example: 'Sau lần để bạn mình chờ lâu ở quán, bạn nhận ra mình thường tính thiếu thời gian đi đường. Lần hẹn sau, bạn xin lỗi về hôm trước rồi chủ động lên chuyến xe sớm hơn.',
    meaning: 'Khi thiên thần thổi kèn, những nhân vật phía dưới cùng ngước lên. Tiếng kèn tựa một lời đánh thức, gợi lúc bạn chợt hiểu ra chuyện đã qua và muốn làm một việc khác đi từ hôm nay.',
    reflection: 'Nếu được làm lại một việc quen thuộc, bạn sẽ mang theo bài học nào?',
  },
  {
    name: 'Thế Giới', english: 'The World',
    example: 'Đến trang cuối cuốn sổ ký họa, bạn lật lại bức vẽ đầu tiên và nhận ra đường nét của mình đã tự tin hơn. Bạn chọn vài bức yêu thích để ghi lại chặng đường vừa hoàn thành.',
    meaning: 'Nhân vật đang múa trong vòng lá xanh khép kín. Hình ảnh ấy gợi một chặng đường đã trọn vẹn và niềm vui nhìn lại những điều ta học được trên đường đi.',
    reflection: 'Bạn muốn ghi lại hoặc nói lời cảm ơn về điều gì khi khép lại chặng này?',
  },
];

export const TAROT_DECK = cards.map((card, id) => ({
  id,
  ...card,
  ...CARD_MEANINGS[card.english],
  image: images['./assets/tarot/' + String(id).padStart(2, '0') + '.webp'],
}));
