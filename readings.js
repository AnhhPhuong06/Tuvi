export const SIGNS = Object.freeze([
  'Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi',
]);

const profiles = [
  {
    summary: 'Tuổi Tý gợi hình ảnh một người tinh ý, nhanh nhẹn và biết xoay xở. Bạn thường nhìn ra lối đi nhỏ khi mọi người còn đang đứng trước một bài toán lớn.',
    work: 'Một cuốn sổ ghi lại các ý tưởng vụt đến sẽ rất hợp với bạn. Cuối tuần, chọn một ý đáng thử nhất và dành cho nó một buổi thật tập trung.',
    love: 'Bạn thường nhớ cả những chi tiết người thân vô tình nhắc đến. Một lời hỏi thăm đúng chuyện họ đang bận lòng là cách bày tỏ tình cảm rất riêng.',
    reflection: 'Trong những điều bạn đang theo đuổi, đâu là việc bạn vẫn muốn làm dù chẳng cần vội?',
  },
  {
    summary: 'Hình tượng tuổi Sửu gắn với sự bền bỉ và đáng tin. Bạn có thể dành nhiều ngày chăm chút một việc nhỏ, đến khi nhìn lại mới thấy mình đã đi xa.',
    work: 'Bạn có duyên với những công việc cần nền tảng chắc. Chia mục tiêu thành vài chặng có điểm dừng để thấy rõ công sức mình đã bỏ ra.',
    love: 'Sự quan tâm của bạn thường nằm trong việc làm cụ thể, như nhớ giờ đón ai đó về. Đôi khi, thêm một câu nói thật lòng sẽ giúp người ấy hiểu bạn hơn.',
    reflection: 'Hôm nay, bạn muốn ghi nhận điều gì mình đã âm thầm làm được?',
  },
  {
    summary: 'Tuổi Dần mang nét dứt khoát và can đảm. Sức bật của bạn thường xuất hiện khi có một việc đáng để bảo vệ hoặc một con đường đáng để thử.',
    work: 'Bạn dễ tạo đà cho một dự án mới. Trước lúc bắt tay vào việc, thử nghe ý kiến của một người quen để bổ sung góc nhìn còn thiếu.',
    love: 'Sự thẳng thắn làm nên nét ấm áp của bạn. Khi có bất đồng, một câu hỏi nhẹ nhàng sẽ mở chỗ cho người kia bày tỏ.',
    reflection: 'Có điều gì bạn đủ can đảm để bắt đầu lại theo cách dịu dàng hơn?',
  },
  {
    summary: 'Tuổi Mão gợi vẻ tinh tế và khả năng lắng nghe. Bạn nhạy với bầu không khí quanh mình và thường biến một góc bình thường thành nơi dễ chịu.',
    work: 'Khả năng quan sát giúp bạn nhận ra điểm thiếu hài hòa trong một kế hoạch. Hãy nói rõ đề xuất của mình, kể cả khi nó mới là một thay đổi nhỏ.',
    love: 'Bạn dễ nhận ra khi người thân cần một khoảng yên. Cũng hãy cho họ biết lúc chính bạn cần được lắng nghe.',
    reflection: 'Khoảng riêng nào trong ngày làm bạn thấy mình được trở về với chính mình?',
  },
  {
    summary: 'Tuổi Thìn thường được hình dung qua tầm nhìn rộng và tinh thần khởi xướng. Bạn thấy hào hứng khi một ý tưởng đủ lớn để có thêm người cùng góp sức.',
    work: 'Thử vẽ ra hình hài đầu tiên của điều bạn muốn làm. Một bản phác nhỏ giúp người đồng hành hiểu ý tưởng và trao đổi cụ thể hơn.',
    love: 'Bạn thường thể hiện tình cảm bằng cách động viên người khác tiến lên. Đôi khi ngồi lại nghe trọn một câu chuyện đã là món quà họ cần.',
    reflection: 'Ước muốn lớn nào của bạn có thể bắt đầu bằng nửa giờ rảnh hôm nay?',
  },
  {
    summary: 'Tuổi Tỵ gắn với sự điềm tĩnh và chiều sâu. Bạn thích hiểu ngọn ngành một câu chuyện trước khi đưa ra lựa chọn của riêng mình.',
    work: 'Dành một khoảng tập trung để đọc kỹ vấn đề rồi viết ra điều còn chưa rõ. Một câu hỏi sắc gọn có thể mở đường cho cả buổi làm việc.',
    love: 'Bạn quý sự tin cậy được bồi đắp từng chút. Kể một mẩu chuyện nhỏ trong ngày giúp người thân bước vào thế giới của bạn dễ hơn.',
    reflection: 'Có điều giản dị nào bạn đã hiểu thêm sau một thời gian kiên nhẫn quan sát?',
  },
  {
    summary: 'Tuổi Ngọ mang tinh thần tự do và ưa chuyển động. Bạn thường tìm lại cảm hứng khi được đổi không gian hoặc trò chuyện với một người có góc nhìn mới.',
    work: 'Những chặng làm việc ngắn, có đích rõ ràng sẽ hợp với nhịp của bạn. Hoàn thành một phần rồi hãy chuyển sang ý tưởng kế tiếp.',
    love: 'Một chuyến tản bộ hoặc bữa ăn ở quán quen có thể trở thành kỷ niệm đẹp. Hỏi xem người đồng hành muốn đi đâu để cả hai cùng háo hức.',
    reflection: 'Lần gần nhất bạn thử một con đường khác trên lối về là khi nào?',
  },
  {
    summary: 'Tuổi Mùi gợi nét mềm mại, giàu tưởng tượng và biết chăm chút. Bạn dễ tìm thấy vẻ đẹp trong cách đặt một nhành hoa hay sắp xếp một bữa cơm.',
    work: 'Gom những hình ảnh và ghi chú làm bạn thích vào một chỗ. Khi cần bắt đầu một việc sáng tạo, đó sẽ là điểm tựa gần gũi.',
    love: 'Bạn chăm sóc người khác rất tự nhiên. Khi cần một bàn tay giúp đỡ, hãy thử nhờ một việc thật cụ thể.',
    reflection: 'Hôm nay, bạn có thể dành sự dịu dàng mình vẫn cho người khác cho chính mình như thế nào?',
  },
  {
    summary: 'Tuổi Thân gắn với óc tò mò và sự linh hoạt. Bạn thường tìm ra cách thứ hai cho một việc tưởng chừng chỉ có một cách làm.',
    work: 'Hãy thử nghiệm ý tưởng ở quy mô nhỏ, ghi lại điều hiệu quả rồi mới mở rộng. Cách này cho phép bạn đổi hướng thoải mái mà vẫn thấy tiến bộ.',
    love: 'Sự dí dỏm của bạn thường làm cuộc trò chuyện nhẹ đi. Một lời hỏi han chân thành sau tiếng cười sẽ khiến người kia cảm thấy gần gũi.',
    reflection: 'Thắc mắc nào gần đây khiến bạn muốn học thêm một điều mới?',
  },
  {
    summary: 'Tuổi Dậu mang nét chỉn chu và sáng rõ. Bạn quý những điều được làm đến nơi đến chốn, từ một lời hẹn nhỏ đến một kế hoạch dài ngày.',
    work: 'Bạn có con mắt tốt với chi tiết. Đặt trước tiêu chí hoàn thành sẽ giúp bạn biết khi nào có thể khép lại việc đang làm.',
    love: 'Bạn bày tỏ sự quan tâm bằng cách giữ lời và chuẩn bị chu đáo. Một lời khen cụ thể cũng sẽ khiến người bên cạnh thấy nỗ lực của họ được nhìn nhận.',
    reflection: 'Việc nào đã đủ tốt để bạn yên tâm đặt xuống và tận hưởng thành quả?',
  },
  {
    summary: 'Tuổi Tuất gợi sự chân thành và lòng trọng nghĩa. Bạn thường là người giữ lời hẹn, nhớ lời nhờ và sẵn lòng ở lại khi một người bạn cần đến.',
    work: 'Bạn làm việc tốt khi hiểu mục đích chung. Trao đổi trước về phần việc của mỗi người sẽ giúp bạn góp sức vừa đủ và bền lâu.',
    love: 'Sự hiện diện đều đặn là món quà của bạn. Thỉnh thoảng, hãy để người thân được làm một việc nhỏ chăm sóc lại bạn.',
    reflection: 'Bạn có thể nhờ ai chia sẻ một việc mình vẫn quen gánh một mình?',
  },
  {
    summary: 'Tuổi Hợi gắn với sự rộng rãi và điềm nhiên. Bạn thường khiến người khác thoải mái bởi cách đón tiếp chân tình và niềm vui từ những điều giản dị.',
    work: 'Bầu không khí dễ chịu giúp bạn làm việc có cảm hứng. Dọn mặt bàn và chọn ra việc quan trọng nhất là một cách khởi đầu nhẹ nhàng.',
    love: 'Bạn thích vun đắp sự gần gũi qua bữa ăn hay câu chuyện thường ngày. Hãy chia sẻ cả mong muốn của mình để sự quan tâm được trao theo hai chiều.',
    reflection: 'Khoảnh khắc bình thường nào hôm nay xứng đáng được bạn dành thêm một chút thời gian?',
  },
];

const dailySummaries = [
  'Bắt đầu từ việc đã nằm trong tay bạn. Một bước nhỏ làm đến nơi sẽ mang lại cảm giác vững vàng cho phần còn lại của ngày.',
  'Chừa một khoảng trống trong lịch hôm nay. Bạn có thể dùng nó cho cuộc chuyện trò đang dang dở hoặc một ý tưởng vừa thành hình.',
  'Hôm nay hợp để quay lại điều bạn từng gác sang một bên. Đọc lại vài dòng ghi chú cũ có thể giúp bạn tìm ra bước kế tiếp.',
  'Chậm lại đôi chút ở những việc quen thuộc. Một chi tiết bạn tình cờ nhìn thấy có thể khiến buổi sáng trở nên đáng nhớ.',
  'Hãy mang một chút chủ động vào ngày mới. Một lời hẹn do bạn đề xuất có thể giúp mọi người dễ tìm được tiếng nói chung.',
  'Một ngày dành cho việc sắp xếp. Chọn một góc nhỏ, làm gọn nó và tận hưởng cảm giác mọi thứ đã về đúng chỗ.',
  'Nhịp hôm nay hợp với sự kiên nhẫn. Có những câu trả lời chỉ hiện ra sau khi bạn dành thêm thời gian lắng nghe.',
  'Hãy để sự tò mò dẫn bạn qua một việc quen. Thử một cách làm khác rồi giữ lại điều khiến bạn thấy thoải mái nhất.',
];

const dailyWork = [
  { text: 'Chọn một đầu việc có thể hoàn tất trong buổi sáng. Cảm giác khép lại nó sẽ giúp bạn tập trung cho phần việc dài hơn.', example: 'Nếu còn cả buổi thuyết trình phải chuẩn bị, bạn có thể chốt ba ý chính và gửi cho nhóm ngay trong buổi sáng. Đó là một phần việc đã có kết quả rõ ràng.' },
  { text: 'Nếu một yêu cầu còn mơ hồ, hãy hỏi lại bằng ví dụ cụ thể. Vài phút trao đổi đầu buổi sẽ giúp bạn đi đúng hướng.', example: 'Khi được nhờ “làm báo cáo cho dễ nhìn”, thử đưa ra hai lựa chọn và hỏi “Bạn muốn một biểu đồ so sánh hay bảng có đủ số liệu từng tháng?”' },
  { text: 'Dành mười phút rà lại lịch hẹn và các mốc cần nhớ. Sau đó chọn ra một việc cần ưu tiên nhất trong ngày.', example: 'Nếu nhóm cần số liệu của bạn trước giờ ăn trưa còn bài tập đến tối mới nộp, hãy gửi số liệu trước để người tiếp theo có thể bắt tay vào việc.' },
  { text: 'Ý tưởng mới đáng để ghi lại ngay. Hãy viết ba dòng về cách bắt đầu trước khi chuyển sang việc khác.', example: 'Nếu chợt nghĩ ra đề tài cho câu lạc bộ, ghi tên đề tài, người bạn muốn mời và điều đầu tiên cần hỏi. Lúc rảnh bạn đã có một điểm để bắt đầu.' },
  { text: 'Thử chia sẻ bản nháp với người bạn tin tưởng. Một nhận xét sớm có thể tiết kiệm cho bạn cả buổi chỉnh sửa.', example: 'Khi mới vẽ xong bố cục tờ rơi, đưa cho một người xem và hỏi “Nhìn vào đây, bạn tìm thấy giờ bắt đầu ở đâu?”. Câu trả lời giúp bạn biết chỗ nào cần làm rõ.' },
  { text: 'Khép lại một việc còn dang dở trước khi nhận thêm lịch hẹn. Buổi chiều của bạn sẽ có nhiều khoảng thở hơn.', example: 'Nếu biên bản họp chỉ còn thiếu ngày bàn giao, hãy xác nhận ngày đó và gửi bản hoàn chỉnh rồi mới nhận lịch trao đổi tiếp theo.' },
  { text: 'Khi cần góp ý, hãy chọn một điểm cụ thể và nói cả điều bạn đánh giá cao. Cuộc trao đổi sẽ dễ đi đến thống nhất.', example: 'Khi đọc bài của bạn cùng nhóm, thử nói “Ví dụ mở đầu rất dễ hiểu. Đoạn sau có ba con số, mình thêm tên đơn vị vào mỗi số nhé?”. Người nghe sẽ biết sửa từ đâu.' },
];

const dailyLove = [
  { text: 'Nhắn cho một người bạn nhớ, kể họ nghe điều nhỏ khiến bạn mỉm cười hôm nay.', example: 'Đi ngang tiệm bánh hai người từng ghé, bạn có thể nhắn “Họ vừa bày lại món bánh dừa cậu thích. Nhìn thấy là tớ nhớ cậu”.' },
  { text: 'Khi ai đó kể chuyện, hãy nghe hết câu rồi hỏi họ muốn được góp ý hay chỉ muốn có người ngồi bên.', example: 'Nếu người thân vừa có một buổi phỏng vấn mệt, thử hỏi “Cậu muốn kể cho nhẹ lòng hay mình cùng nghĩ cách cho buổi sau?”. Để họ chọn nhịp trò chuyện.' },
  { text: 'Một lời cảm ơn cụ thể sẽ ấm áp hơn nhiều. Hãy nhắc lại đúng việc người ấy đã làm cho bạn.', example: 'Bạn có thể nói “Cảm ơn vì hôm qua đã chờ mình ở bến xe. Thấy bạn đứng đó mình yên tâm hẳn”. Người nghe biết chính xác việc nhỏ nào đã giúp được bạn.' },
  { text: 'Rủ người thân cùng chuẩn bị một bữa ăn. Chọn món đơn giản để còn thời gian kể nhau nghe chuyện trong ngày.', example: 'Hẹn nhau cuốn vài chiếc gỏi cuốn ở nhà. Trong lúc nhặt rau và chia phần, mỗi người có thể kể một điều vui nhất trong ngày.' },
  { text: 'Nếu có điều chưa hiểu nhau, hãy hẹn một lúc cả hai thảnh thơi. Bắt đầu bằng cảm nhận của chính mình.', example: 'Nếu buổi hẹn vừa bị đổi vào phút cuối, bạn có thể nói “Lúc chờ, mình hơi lo. Lần tới nếu trễ, cậu nhắn mình một câu nhé?”.' },
  { text: 'Thử hỏi một câu khác thường ngày, chẳng hạn điều gì đã khiến họ bất ngờ tuần này.', example: 'Trong bữa cơm, hỏi “Hôm nay có ai làm con bật cười không?” rồi chờ nghe cả câu chuyện. Một câu cụ thể thường dễ trả lời hơn lời hỏi thăm chung.' },
  { text: 'Một tấm ảnh cũ hay bài hát quen có thể gợi lại câu chuyện đẹp. Chia sẻ nó với người đã cùng bạn tạo nên kỷ niệm.', example: 'Gửi lại tấm ảnh chuyến đi biển và hỏi “Cậu còn nhớ mình trú mưa ở quán nào hôm ấy không?”. Mỗi người có thể góp một mẩu khác của cùng kỷ niệm.' },
];

const dailyReflections = [
  'Trước lúc khép ngày, ghi lại một điều đã diễn ra tốt hơn bạn mong đợi.',
  'Hãy dành vài phút ngồi bên cửa sổ và để ý xem ánh sáng trong căn phòng thay đổi ra sao.',
  'Cất điện thoại trong một quãng đi bộ ngắn. Thử gọi tên ba âm thanh quanh bạn.',
  'Chọn lại một việc bạn vẫn làm vì thói quen. Bạn muốn giữ, thay đổi hay dành ít thời gian hơn cho việc ấy?',
  'Đọc vài trang sách hoặc nghe trọn một bản nhạc bạn thích, dành riêng khoảng thời gian ấy cho mình.',
  'Nhìn lại lịch hôm nay và đánh dấu khoảnh khắc bạn thấy thoải mái nhất. Điều gì đã tạo nên khoảnh khắc ấy?',
];

const colors = ['Xanh ngọc', 'Đỏ son', 'Vàng mật', 'Xanh rêu', 'Tím nhạt', 'Nâu hạt dẻ', 'Trắng ngà', 'Hồng đất'];

function checkSign(index) {
  if (!Number.isInteger(index) || index < 0 || index >= SIGNS.length) {
    throw new RangeError('Chỉ số con giáp phải là số nguyên từ 0 đến 11.');
  }
}

export function getBirthReading(zodiacIndex) {
  checkSign(zodiacIndex);
  const profile = profiles[zodiacIndex];
  return {
    title: `Tổng quan tuổi ${SIGNS[zodiacIndex]}`,
    summary: profile.summary,
    sections: [
      { title: 'Công việc', text: profile.work },
      { title: 'Tình cảm', text: profile.love },
      { title: 'Điều để chiêm nghiệm', text: profile.reflection },
    ],
  };
}

// The same date and sign always receive the same editorial selection.
function dailySeed(key) {
  let hash = 2166136261;
  for (const character of key) {
    hash = Math.imul(hash ^ character.charCodeAt(0), 16777619);
  }
  hash ^= hash >>> 16;
  return hash >>> 0;
}

export function getDailyReading(zodiacIndex, dateKey) {
  checkSign(zodiacIndex);
  const day = new Date(`${dateKey}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey) || Number.isNaN(day.valueOf()) || day.toISOString().slice(0, 10) !== dateKey) {
    throw new RangeError('Ngày xem phải là một ngày hợp lệ ở dạng YYYY-MM-DD.');
  }
  const key = `${dateKey}:${zodiacIndex}:`;
  const choose = (topic, choices) => choices[dailySeed(key + topic) % choices.length];
  return {
    title: `Tử vi tuổi ${SIGNS[zodiacIndex]}`,
    summary: choose('overview', dailySummaries),
    sections: [
      { title: 'Công việc', text: choose('work', dailyWork).text },
      { title: 'Tình cảm', text: choose('love', dailyLove).text },
      { title: 'Dành cho bạn', text: choose('reflection', dailyReflections) },
    ],
    color: choose('color', colors),
    number: 1 + dailySeed(key + 'number') % 99,
  };
}

export function getDailyExamples(sections) {
  const workText = sections.find(section => section.title === 'Công việc')?.text;
  const loveText = sections.find(section => section.title === 'Tình cảm')?.text;
  return {
    work: dailyWork.find(item => item.text === workText)?.example,
    love: dailyLove.find(item => item.text === loveText)?.example,
  };
}

const pairReadings = {
  same: {
    summary: 'Hai người cùng con giáp có thể dễ nhận ra những nét quen thuộc ở nhau. Điều thú vị là mỗi người vẫn mang theo một câu chuyện riêng.',
    talk: 'Chọn một kỷ niệm cả hai cùng có mặt và lần lượt kể lại. Bạn có thể ngạc nhiên vì những chi tiết mỗi người đã ghi nhớ.',
    together: 'Thử đổi vai trong một việc quen thuộc. Qua đó, cả hai có dịp thấy phần công sức của người kia.',
  },
  harmony: {
    summary: 'Trong cách xem địa chi dân gian, hai tuổi này tạo thành một cặp lục hợp, tượng trưng cho sự bổ trợ. Một người có thể mang đến đúng điều người kia đang cần.',
    talk: 'Hỏi nhau xem gần đây việc gì đã khiến mỗi người vui nhất. Câu trả lời giúp hai bạn chọn được cách quan tâm thật vừa vặn.',
    together: 'Cùng lên kế hoạch cho một buổi cuối tuần. Mỗi người chuẩn bị một phần theo sở thích để cả hai đều có niềm vui khi góp sức.',
  },
  trio: {
    summary: 'Theo quan niệm dân gian, hai tuổi này cùng thuộc một nhóm tam hợp. Hình ảnh ấy gợi đến những người dễ tìm ra một hướng đi chung.',
    talk: 'Thử kể cho nhau nghe một mục tiêu trong vài tháng tới. Nhìn xem hai dự định có thể gặp nhau ở bước nhỏ nào.',
    together: 'Chọn một điều mới muốn học cùng nhau. Giữ nhịp nhẹ nhàng để cả hai có thời gian tận hưởng từng lần tiến bộ.',
  },
  opposite: {
    summary: 'Hai tuổi nằm ở vị trí đối diện trên vòng địa chi, thường gọi là lục xung. Có thể xem đây như lời gợi nhắc để dành thêm thời gian hiểu nhịp riêng của nhau.',
    talk: 'Cùng nói rõ khi nào mình cần ở bên nhau và khi nào cần khoảng riêng. Một thỏa thuận cụ thể sẽ dễ thực hiện hơn lời hứa chung chung.',
    together: 'Mỗi người chọn một hoạt động cho buổi hẹn, rồi thử cả hai. Sự khác biệt sẽ dễ khám phá hơn khi mỗi người đều được lựa chọn.',
  },
  neutral: {
    summary: 'Câu chuyện của hai người có thể bắt đầu từ những điều rất đời thường, như một sở thích chung hay cách cả hai giữ lời hẹn với nhau.',
    talk: 'Mỗi người kể một việc nhỏ khiến mình cảm thấy được chăm sóc. Dùng chính câu trả lời ấy cho lần gặp tiếp theo.',
    together: 'Tạo một thói quen chung thật dễ giữ, như đi bộ sau bữa tối hoặc gọi cho nhau vào cuối tuần.',
  },
};

export function compatibilityGroup(firstZodiacIndex, secondZodiacIndex) {
  checkSign(firstZodiacIndex);
  checkSign(secondZodiacIndex);
  const distance = Math.abs(firstZodiacIndex - secondZodiacIndex);
  if (distance === 0) return 'same';
  if ((firstZodiacIndex + secondZodiacIndex) % 12 === 1) return 'harmony';
  if (distance % 4 === 0) return 'trio';
  if (distance === 6) return 'opposite';
  return 'neutral';
}

export function getCompatibility(firstZodiacIndex, secondZodiacIndex) {
  const reading = pairReadings[compatibilityGroup(firstZodiacIndex, secondZodiacIndex)];
  return {
    title: `Tuổi ${SIGNS[firstZodiacIndex]} và tuổi ${SIGNS[secondZodiacIndex]}`,
    summary: reading.summary,
    sections: [
      { title: 'Trò chuyện', text: reading.talk },
      { title: 'Đồng hành', text: reading.together },
    ],
  };
}
