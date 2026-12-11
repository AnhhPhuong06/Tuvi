import { canChiYear, solarToLunar, zodiacAnimal } from './calendar.js';
import { SIGNS, compatibilityGroup, getDailyExamples } from './readings.js';

const birthExamples = {
  Tý: 'Khi bài nhóm thiếu tư liệu, bạn có thể thử hỏi thư viện, tìm trong ghi chú cũ hoặc nhờ bạn cùng lớp gợi ý. Hãy nhớ lại một lần bạn đã xoay xở như vậy và cách nào thực sự giúp được cả nhóm.',
  Sửu: 'Nếu đang học đàn, sự bền bỉ có thể là tập chậm bốn ô nhịp mỗi tối. Sau một tuần, nghe lại bản thu đầu tiên sẽ giúp bạn nhận ra mình đã tiến bộ ở đâu.',
  Dần: 'Trong một buổi họp còn nhiều do dự, bạn có thể xung phong thử ý tưởng trước. Hỏi thêm một người xem có điểm nào mình bỏ sót giúp sự chủ động đi cùng việc lắng nghe.',
  Mão: 'Nếu thấy một người bạn bỗng ít nói, bạn có thể ngồi cạnh và hỏi “Hôm nay cậu có muốn kể chuyện gì không?”. Sự tinh tế nằm ở việc để ý rồi cho họ quyền chọn có chia sẻ hay không.',
  Thìn: 'Bạn muốn mở một nhóm đọc sách. Thử phác buổi gặp đầu tiên bằng ba chi tiết: cuốn sách, thời gian và một câu hỏi để thảo luận. Người khác sẽ dễ hình dung cách tham gia.',
  Tỵ: 'Trước khi nhận một phần việc mới, bạn có thể đọc lại yêu cầu và hỏi “Đến cuối tuần, nhóm cần một bản nháp hay bản hoàn chỉnh?”. Một câu hỏi rõ có thể giúp cả nhóm tiết kiệm thời gian.',
  Ngọ: 'Nếu một buổi ôn tập dài khiến bạn mất tập trung, hãy chọn một bài cụ thể để làm xong trước giờ nghỉ. Sau khi đi bộ một vòng, quay lại kiểm tra xem cách chia chặng này có hợp với bạn.',
  Mùi: 'Khi chuẩn bị sinh nhật cho một người bạn, hãy thử chọn một món ăn gắn với kỷ niệm chung. Việc ấy vừa cho bạn chỗ sáng tạo, vừa giúp người kia nhận ra vì sao mình được quan tâm.',
  Thân: 'Nếu cách ghi chép cũ khiến bạn khó nhớ bài, thử vẽ sơ đồ cho một chương rồi tự kể lại nội dung. Bạn sẽ có căn cứ để quyết định có nên đổi cách học cho các chương sau.',
  Dậu: 'Khi chuẩn bị gửi bài thuyết trình, thử đặt ba tiêu chí hoàn thành: ý chính rõ, số liệu đúng, chữ dễ đọc. Đã đạt cả ba thì bạn có thể gửi bản nháp cho nhóm góp ý.',
  Tuất: 'Nếu thường nhận làm nốt phần việc của bạn bè, thử giúp bằng một cuộc hẹn ngắn để cùng tháo gỡ chỗ vướng. Hai người vẫn có thể giữ lời với nhau và mỗi người vẫn đảm nhận được phần mình.',
  Hợi: 'Nếu bạn thường để mọi người chọn quán, lần tới thử nói “Hôm nay mình thích ăn bún, tụi mình tìm chỗ nào cùng thích nhé?”. Một sở thích nhỏ giúp sự quan tâm đi theo cả hai chiều.',
};

const pairExamples = {
  same: ['Cùng con giáp', 'Hai năm sinh có cùng địa chi. Trong cách xem dân gian, hai người cùng tuổi được luận theo một hình tượng chung.', 'Hai bạn thử kể riêng về một kỳ nghỉ lý tưởng. Có thể cùng thích đi biển nhưng một người muốn lên lịch trước, người kia lại muốn tự do khám phá.'],
  harmony: ['Lục hợp', '“Lục” là sáu. Trong 12 địa chi có sáu cặp được dân gian xem là dễ bổ trợ cho nhau. Hai địa chi của bạn tạo thành một cặp như vậy.', 'Khi chuẩn bị một chuyến đi, hãy hỏi “Phần nào bạn làm thấy thích nhất?”. Một người có thể tìm đường, người kia chọn chỗ nghỉ. Chính việc hỏi nhau giúp cả hai tìm được cách phối hợp phù hợp.'],
  trio: ['Tam hợp', '“Tam” là ba. Mỗi nhóm tam hợp gồm ba địa chi được dân gian xem là có nét tương đồng. Hai tuổi đang xem thuộc cùng một nhóm.', 'Thử chọn một mục tiêu chung như dành một buổi tối mỗi tuần để nấu ăn. Mỗi người góp một ý về món và thời gian, rồi cùng chọn điều cả hai muốn thực hiện.'],
  opposite: ['Lục xung', 'Hai địa chi cách nhau sáu vị trí trên vòng 12 con giáp. Dân gian gọi sáu cặp đối diện ấy là lục xung và dùng hình ảnh này để nói về nhịp sống khác nhau.', 'Nếu một người thích gặp bạn bè còn người kia muốn nghỉ ở nhà, thử hỏi “Cuối tuần này điều gì giúp bạn nạp lại năng lượng?”. Câu trả lời cụ thể giúp hai người thương lượng về lịch hẹn.'],
  neutral: ['Hai địa chi khác nhóm', 'Hai địa chi này nằm ngoài các cặp lục hợp, lục xung và các nhóm tam hợp mà công cụ đang xét. Bài xem vì thế tập trung vào cách hai người giao tiếp trong đời sống.', 'Mỗi người thử hoàn thành câu “Mình thấy được quan tâm khi…”. Một người có thể thích tin nhắn hỏi thăm, người kia thích được san sẻ việc nhà. Hãy chọn một việc có thể làm cho nhau tuần này.'],
};

function signOf(year) {
  return ((year - 4) % 12 + 12) % 12;
}

function readSolarDate(key) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) return null;
  const [year, month, day] = key.split('-').map(Number);
  const date = new Date(key + 'T12:00:00Z');
  if (!year || date.getUTCFullYear() !== year || date.getUTCMonth() + 1 !== month || date.getUTCDate() !== day) return null;
  return { year, month, day, label: key.split('-').reverse().join('/') };
}

function explainBirth(date) {
  const lunar = solarToLunar(date.day, date.month, date.year);
  const yearName = canChiYear(lunar.year);
  const [stem, branch] = yearName.split(' ');
  const rollover = lunar.year < date.year ? ' Lúc đó chưa đến Tết Nguyên đán của năm ' + date.year + ', nên tuổi vẫn tính theo năm âm trước.' : '';
  return [
    { title: 'Vì sao bạn thuộc tuổi ' + branch + '?', text: 'Ngày sinh ' + date.label + ' dương lịch tương ứng ngày ' + lunar.day + ' tháng ' + lunar.month + (lunar.leap ? ' nhuận' : '') + ' năm ' + yearName + ' theo lịch Việt Nam.' + rollover + ' Trong tên năm, ' + stem + ' là thiên can, còn ' + branch + ' là địa chi. Địa chi này ứng với con ' + zodiacAnimal(lunar.year).toLowerCase() + ', nên bài xem dùng tuổi ' + branch + '.' },
    { title: 'Đối chiếu với trải nghiệm của bạn', text: 'Phần tính cách, công việc và tình cảm dựa trên hình tượng dân gian của tuổi ' + branch + '. ' + birthExamples[branch] },
  ];
}

function explainDaily(record, sign, date) {
  const { sections, color, number } = record.reading;
  const examples = getDailyExamples(sections);
  const notes = [{ title: 'Bài xem được chọn theo đâu?', text: 'Bạn chọn tuổi ' + SIGNS[sign] + ' và ngày ' + date.label + ' dương lịch. Hai thông tin này xác định bộ gợi ý trong ngày. Hãy chọn một ý phù hợp với lịch làm việc hoặc cuộc hẹn thực tế của mình để thử.' }];
  if (examples.work) notes.push({ title: 'Áp dụng phần công việc', text: examples.work });
  if (examples.love) notes.push({ title: 'Áp dụng phần tình cảm', text: examples.love });
  if (typeof color === 'string' && Number.isInteger(number)) {
    notes.push({ title: 'Sắc màu và con số có ý nghĩa gì?', text: color + ' và số ' + number + ' là hai biểu tượng đi kèm bài xem ngày ' + date.label + '. Bạn có thể dùng màu này để đánh dấu một lời nhắc trong sổ, hoặc dùng con số làm dấu hiệu riêng để nhớ việc muốn làm hôm nay.' });
  }
  return notes;
}

export function explainReading(record) {
  if (typeof record?.id !== 'string') return [];
  if (record.kind === 'life' && record.id.startsWith('life-')) {
    const date = readSolarDate(record.id.slice(5));
    return date ? explainBirth(date) : [];
  }
  if (record.kind === 'daily' && Array.isArray(record.reading?.sections)) {
    const match = /^daily-(\d{1,2})-(\d{4}-\d{2}-\d{2})$/.exec(record.id);
    if (!match) return [];
    const date = readSolarDate(match[2]);
    return date && Number(match[1]) < SIGNS.length ? explainDaily(record, Number(match[1]), date) : [];
  }
  if (record.kind !== 'match') return [];
  const years = /^match-([1-9]\d{0,3})-([1-9]\d{0,3})$/.exec(record.id);
  if (!years) return [];
  const first = Number(years[1]);
  const second = Number(years[2]);
  const a = signOf(first);
  const b = signOf(second);
  const [label, meaning, example] = pairExamples[compatibilityGroup(a, b)];
  return [
    { title: 'Hai tuổi được xác định thế nào?', text: 'Năm âm lịch ' + first + ' là năm ' + canChiYear(first) + ', còn năm ' + second + ' là năm ' + canChiYear(second) + '. Chữ thứ hai trong tên năm gọi là địa chi. Để xem cặp tuổi này, ta đối chiếu ' + SIGNS[a] + ' với ' + SIGNS[b] + '.' },
    { title: label + ' có nghĩa gì?', text: meaning },
    { title: 'Một tình huống để hai bạn cùng thử', text: example },
  ];
}
