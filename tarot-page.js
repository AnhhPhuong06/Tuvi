import './tarot-page.css';
import { icon } from './icons.js';
import { TAROT_DECK } from './tarot-deck.js';

const positions = {
  1: ['Thông điệp dành cho bạn'],
  3: ['Chuyện đã qua', 'Hiện tại', 'Hướng đi'],
};

// Each cue has a different role depending on where the card falls in the spread.
const spreadCues = {
  'The Fool': {
    memory: 'bạn bước vào một việc mới dù chưa biết mình có thích nó hay không',
    question: 'Phần nào của việc này khiến mình tò mò muốn thử?',
    step: 'Chọn một lần thử có thể làm ngay, như dự một buổi học hoặc làm một bản nháp. Sau đó ghi lại điều khiến bạn muốn tiếp tục.',
  },
  'The Magician': {
    memory: 'bạn xoay xở được nhờ một kỹ năng hoặc món đồ sẵn có',
    question: 'Mình đã có sẵn kỹ năng, dụng cụ hoặc người hỗ trợ nào cho việc này?',
    step: 'Chọn một thứ đang có sẵn và dùng nó để hoàn thành phần nhỏ nhất của việc bạn định làm.',
  },
  'The High Priestess': {
    memory: 'bạn chần chừ và sau đó mới hiểu điều gì làm mình băn khoăn',
    question: 'Có chi tiết nào mình vẫn thấy lấn cấn nhưng chưa nói thành lời?',
    step: 'Viết nốt câu “Mình còn băn khoăn vì…”. Từ câu vừa viết, chọn một điều bạn muốn hỏi thêm.',
  },
  'The Empress': {
    memory: 'một việc nhỏ ai đó làm cho bạn đã giúp một ngày khó khăn trở nên dễ chịu hơn',
    question: 'Mình hoặc người liên quan đang cần sự chăm sóc cụ thể nào?',
    step: 'Hỏi người trong cuộc xem họ cần được lắng nghe, giúp một việc hay nghỉ một lúc. Chọn một việc bạn có thể làm cho họ hoặc cho chính mình.',
  },
  'The Emperor': {
    memory: 'công việc chạy trôi chảy hơn khi mọi người thống nhất trách nhiệm',
    question: 'Việc nào đang thiếu người phụ trách hoặc thiếu một thời hạn rõ ràng?',
    step: 'Ghi tên một việc, người sẽ làm và lúc cần xong. Nếu có người khác cùng làm, hãy thống nhất ba chi tiết đó với họ.',
  },
  'The Hierophant': {
    memory: 'bạn học được một mẹo nhờ ngồi cạnh người đã làm việc đó nhiều lần',
    question: 'Ai từng trải qua chuyện tương tự và có thể giải thích cho mình?',
    step: 'Mang một câu hỏi cụ thể đến người có kinh nghiệm. Hãy hỏi thêm vì sao họ lại chọn cách làm ấy.',
  },
  'The Lovers': {
    memory: 'bạn phải chọn giữa hai điều đều có ý nghĩa với mình',
    question: 'Trong lựa chọn này, điều gì thực sự quan trọng với mình và với người kia?',
    step: 'Viết ra điều bạn muốn giữ gìn nhất. Nếu lựa chọn có liên quan đến người khác, mời họ trả lời cùng câu hỏi rồi so hai câu trả lời.',
  },
  'The Chariot': {
    memory: 'hai kế hoạch cùng lúc đòi hỏi thời gian của bạn',
    question: 'Nếu hôm nay chỉ tiến được một bước, mình muốn bước đó đưa mình gần mục tiêu nào?',
    step: 'Chọn một đích nhỏ có thể nhận ra khi hoàn thành. Đặt riêng một khoảng thời gian để làm việc gần đích đó nhất.',
  },
  'Strength': {
    memory: 'bạn giữ được bình tĩnh trong một cuộc trao đổi khó',
    question: 'Mình cần một khoảng dừng ở đâu để nói rõ điều muốn nói?',
    step: 'Thử nói thành tiếng một câu ngắn về nhu cầu của bạn. Khi quay lại cuộc trao đổi, cho mình một nhịp thở trước khi nói câu ấy.',
  },
  'The Hermit': {
    memory: 'bạn hiểu rõ mong muốn của mình hơn sau một lúc yên tĩnh',
    question: 'Khi tạm gác ý kiến của mọi người, mình thực sự nghĩ gì về chuyện này?',
    step: 'Dành vài phút viết riêng suy nghĩ của bạn. Gạch dưới câu thể hiện rõ nhất điều bạn muốn.',
  },
  'Wheel of Fortune': {
    memory: 'kế hoạch đổi bất ngờ và bạn phải tìm một cách làm khác',
    question: 'Trong những điều vừa thay đổi, phần nào mình còn có thể thu xếp?',
    step: 'Ghi lại mục tiêu ban đầu và nghĩ thêm một cách để đạt mục tiêu đó với điều kiện hiện tại.',
  },
  'Justice': {
    memory: 'bạn đổi ý sau khi được nghe thêm một phía của câu chuyện',
    question: 'Mình đang dựa vào thông tin nào và còn thiếu góc nhìn của ai?',
    step: 'Kiểm tra lại một chi tiết có thể đối chiếu được, rồi hỏi ý kiến người chịu ảnh hưởng trước khi chốt lựa chọn.',
  },
  'The Hanged Man': {
    memory: 'bạn nhận ra điều mình bỏ sót sau khi thử đứng ở vị trí người khác',
    question: 'Nếu nhìn từ phía người còn lại, mình sẽ thấy khó khăn nào?',
    step: 'Thử kể lại tình huống bằng lời của người kia. Chọn một điều bạn đang đoán và hỏi họ xem mình hiểu đúng chưa.',
  },
  'Death': {
    memory: 'bạn đã khép lại một chặng đường, như chuyển chỗ ở hoặc kết thúc một công việc',
    question: 'Trong chuyện này, điều gì đã đến lúc khép lại để mình dành sức cho việc tiếp theo?',
    step: 'Chọn một việc nhỏ để đánh dấu sự kết thúc, chẳng hạn cất tài liệu cũ hoặc bàn giao món đồ còn giữ. Ghi lại điều bạn muốn mang theo từ chặng vừa qua.',
  },
  'Temperance': {
    memory: 'bạn duy trì được một việc lâu hơn nhờ điều chỉnh nhịp độ',
    question: 'Phần nào đang chiếm quá nhiều thời gian hoặc sức lực của mình?',
    step: 'Điều chỉnh một việc vừa sức cho ngày mai, chẳng hạn rút ngắn một buổi tập. Sau khi thử, xem bạn còn đủ sức cho những việc khác không.',
  },
  'The Devil': {
    memory: 'bạn làm theo thói quen rồi mới nhận ra mình muốn một kết quả khác',
    question: 'Điều gì thường xảy ra ngay trước khi mình lặp lại thói quen này?',
    step: 'Nhận diện một dấu hiệu báo trước thói quen đó. Chọn sẵn một hành động thay thế thật nhỏ để thử vào lần sau.',
  },
  'The Tower': {
    memory: 'một kế hoạch tưởng đã chắc chắn bỗng phải làm lại',
    question: 'Có giả định nào trong kế hoạch của mình cần được kiểm tra lại?',
    step: 'Kiểm tra một điều kế hoạch đang phụ thuộc vào, như thời gian hoặc địa điểm. Ghi lại một phương án dự phòng cho riêng điều đó.',
  },
  'The Star': {
    memory: 'một sự động viên nhỏ giúp bạn lấy lại tinh thần',
    question: 'Điều gì từng giúp mình nhẹ lòng và vẫn còn trong tầm tay?',
    step: 'Chọn lại một việc từng giúp bạn lấy sức, như đi bộ một đoạn hay gọi cho người bạn tin. Dành cho nó một khoảng thời gian cụ thể.',
  },
  'The Moon': {
    memory: 'bạn từng đoán ý người khác rồi phát hiện mình hiểu thiếu một chi tiết',
    question: 'Đâu là điều mình đã biết rõ và đâu là điều mình đang suy đoán?',
    step: 'Viết riêng một điều bạn quan sát được và một điều bạn đang đoán. Chọn một câu hỏi giúp kiểm tra điều thứ hai.',
  },
  'The Sun': {
    memory: 'bạn thấy vui khi một tiến bộ nhỏ của mình được ghi nhận',
    question: 'Trong chuyện đang nghĩ tới, mình đã làm được điều gì đáng ghi nhận?',
    step: 'Chọn một dấu hiệu tiến bộ thật cụ thể và chia sẻ với người đã đồng hành. Kể cho họ nghe vì sao điều ấy có ý nghĩa với bạn.',
  },
  'Judgement': {
    memory: 'bạn hiểu ra một bài học sau khi có dịp nhìn lại chuyện cũ',
    question: 'Kinh nghiệm nào giúp mình biết lần này mình muốn làm khác đi điều gì?',
    step: 'Viết một câu bắt đầu bằng “Lần tới mình sẽ…”. Điền vào đó một hành động bạn có thể tự làm khi tình huống xuất hiện lần nữa.',
  },
  'The World': {
    memory: 'bạn hoàn thành một việc và nhìn thấy mình đã tiến xa thế nào',
    question: 'Mình đang ở đâu so với lúc bắt đầu và còn điều gì cần làm để khép lại?',
    step: 'Đặt một kết quả hiện tại cạnh điểm xuất phát. Ghi lại điều đã hoàn thành và điều bạn muốn giữ cho chặng sau.',
  },
};

export function tarotSpreadGuide(cards) {
  if (!Array.isArray(cards) || !positions[cards.length]) return '';
  const drawn = cards.map(card => Number.isInteger(card?.id) ? TAROT_DECK[card.id] : null);
  if (drawn.some(card => !card || !spreadCues[card.english])) return '';
  const first = drawn[0];
  const last = drawn[drawn.length - 1];
  const single = drawn.length === 1;
  const memory = spreadCues[first.english].memory;
  const present = single ? first : drawn[1];
  const question = spreadCues[present.english].question;
  const reading = single
    ? `Để liên hệ lá <strong>${first.name}</strong> với câu hỏi của mình, bạn hãy nhớ lại một lần ${memory}. Nhìn vào tình huống hôm nay và tự hỏi “${question}”`
    : `Ở vị trí <strong>Chuyện đã qua</strong>, ${first.name} gợi bạn nhớ lại một lần ${memory}. Đặt trải nghiệm ấy cạnh lá ${present.name} ở vị trí <strong>Hiện tại</strong> rồi tự hỏi “${question}” Câu trả lời sẽ giúp bạn cân nhắc gợi ý của ${last.name} ở vị trí <strong>Hướng đi</strong>.`;
  return `<section class="tarot-spread-guide">
    <h3>${single ? 'Lá bài này gợi gì cho bạn?' : 'Đọc ba lá cùng nhau'}</h3>
    <p>${reading}</p>
    <p class="tarot-next-step"><strong>Một việc bạn có thể thử</strong>${spreadCues[last.english].step}</p>
  </section>`;
}

function interpretation(card) {
  return [
    { label: 'Ý nghĩa lá bài', text: card.meaning },
    { label: 'Đọc hình ảnh trên lá', text: card.symbols },
    { label: 'Trong công việc và học tập', text: card.work },
    { label: 'Trong tình cảm', text: card.love },
    { label: 'Ví dụ đời thường', text: card.example },
    { label: 'Câu hỏi dành cho bạn', text: card.reflection },
  ];
}

function cardNotes(card) {
  return `<dl class="tarot-text">${interpretation(card).map(part => `<div><dt>${part.label}</dt><dd>${part.text}</dd></div>`).join('')}</dl>`;
}

function guideForPosition(card, index, count) {
  const cue = spreadCues[card.english];
  if (count === 1) return card.theme + '. ' + cue.question;
  if (index === 0) return 'Nhớ lại một lần ' + cue.memory + '. Trải nghiệm ấy còn ảnh hưởng đến cách bạn nhìn câu hỏi hôm nay ra sao?';
  return index === 1 ? cue.question : cue.step;
}

export function tarotNotes(cards) {
  const spread = positions[cards.length];
  if (!spread) return '';
  return `<div class="tarot-notes">${cards.map((card, i) => `<article class="tarot-interpretation">
    <div class="tarot-note-heading"><span class="tarot-position">${spread[i]}</span>
      <h3>${card.name}</h3><i lang="en">${card.english}</i><p class="tarot-position-guide">${guideForPosition(card, i, cards.length)}</p></div>
    ${cardNotes(card)}
  </article>`).join('')}</div>`;
}

function libraryMarkup() {
  const entries = TAROT_DECK.map(card => `<details class="tarot-entry" name="tarot-entry" data-card-id="${card.id}">
    <summary><span class="tarot-entry-number">${card.id}</span><span class="tarot-entry-name"><strong>${card.name}</strong><i lang="en">${card.english}</i></span>
      <span class="tarot-entry-theme">${card.theme}</span>${icon('down', 15)}</summary>
    <div class="tarot-entry-body">
      <figure><img src="${card.image}" loading="lazy" decoding="async" alt="Minh họa lá ${card.name} trong bộ Rider–Waite–Smith"></figure>
      <div>${cardNotes(card)}
        <h3 class="tarot-positions-title">Khi lá ${card.name} xuất hiện trong trải ba lá</h3>
        <dl class="tarot-positions">${positions[3].map((position, index) => `<div><dt>${position}</dt><dd>${guideForPosition(card, index, 3)}</dd></div>`).join('')}</dl>
      </div>
    </div>
  </details>`).join('');
  return `<details class="tarot-guide-more tarot-library">
    <summary>Tra cứu ý nghĩa 22 lá Tarot ${icon('down', 15)}</summary>
    <div class="tarot-filter" hidden><label for="tarot-card-search">Tìm theo tên tiếng Việt hoặc tiếng Anh</label>
      <input type="search" id="tarot-card-search" placeholder="Ví dụ: Mặt Trăng, The Moon" autocomplete="off">
      <span class="tarot-search-status" role="status"></span></div>
    <div class="tarot-entries">${entries}</div>
  </details>`;
}

function searchableName(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ', 'd').trim();
}

function activateLibrary(container) {
  const library = container.querySelector('.tarot-library');
  const field = library.querySelector('input');
  const status = library.querySelector('[role="status"]');
  const entries = [...library.querySelectorAll('.tarot-entry')];
  const names = TAROT_DECK.map(card => searchableName(card.name + ' ' + card.english));
  library.querySelector('.tarot-filter').hidden = false;
  field.addEventListener('input', () => {
    const query = searchableName(field.value);
    let total = 0;
    for (const entry of entries) {
      entry.hidden = !names[Number(entry.dataset.cardId)].includes(query);
      if (!entry.hidden) total++;
    }
    status.textContent = query ? (total ? 'Tìm thấy ' + total + ' lá.' : 'Chưa tìm thấy lá này. Hãy thử tên khác.') : '';
  });
}

function shuffleDeck() {
  const deck = [...TAROT_DECK];
  const random = new Uint32Array(1);
  for (let remaining = deck.length; remaining > 1; remaining--) {
    const limit = 2 ** 32 - (2 ** 32 % remaining);
    do { crypto.getRandomValues(random); } while (random[0] >= limit);
    const index = random[0] % remaining;
    [deck[remaining - 1], deck[index]] = [deck[index], deck[remaining - 1]];
  }
  return deck;
}

function spreadRecord(cards) {
  const cardIds = cards.map(card => card.id);
  const single = cards.length === 1;
  const title = single ? cards[0].name : 'Trải bài ba lá';
  const subtitle = single ? 'Tarot một lá · ' + cards[0].english : cards.map(card => card.name).join(' · ');
  const summary = single ? 'Đọc ý nghĩa lá bài, rồi so sánh ví dụ với tình huống bạn đang nghĩ tới. Câu hỏi ở cuối giúp bạn chọn điều đáng thử.'
    : 'Đọc từ trái sang phải để nhận ra ảnh hưởng của chuyện cũ, điều đang diễn ra và một bước có thể thử tiếp theo.';
  const sections = cards.map((card, index) => ({
    title: positions[cards.length][index] + ' · ' + card.name,
    text: [guideForPosition(card, index, cards.length), ...interpretation(card).map(part => part.label + '\n' + part.text)].join('\n\n'),
  }));
  return {
    id: 'tarot-' + cardIds.join('-'), kind: 'tarot', title, subtitle,
    reading: { title, summary, sections, cardIds },
  };
}

const cardBack = `<svg class="tarot-card-back" aria-hidden="true" viewBox="0 0 90 148" preserveAspectRatio="none">
  <g fill="none" stroke="currentColor" stroke-width=".9" stroke-linejoin="round">
    <rect x="4" y="4" width="82" height="140" rx="5"/><rect x="7" y="7" width="76" height="134" rx="3" opacity=".52"/>
    <path d="M13 27V13h14m36 0h14v14m0 94v14H63m-36 0H13v-14M45 14 78 74 45 134 12 74z" opacity=".72"/>
    <ellipse cx="45" cy="74" rx="24" ry="29"/><circle cx="45" cy="74" r="18.8" stroke-dasharray="1 2"/>
    <path d="m45 48 4.7 18.8L62 57l-9.8 12.2L71 74l-18.8 4.8L62 91l-12.3-9.8L45 100l-4.7-18.8L28 91l9.8-12.2L19 74l18.8-4.8L28 57l12.3 9.8z"/>
    <path d="m45 57 3.3 13.7L62 74l-13.7 3.3L45 91l-3.3-13.7L28 74l13.7-3.3z" fill="currentColor"/>
    <path d="m45 23 1.3 4.7L51 29l-4.7 1.3L45 35l-1.3-4.7L39 29l4.7-1.3zm0 90 1.3 4.7L51 119l-4.7 1.3L45 125l-1.3-4.7L39 119l4.7-1.3z"/>
    <circle cx="16" cy="41" r="1"/><circle cx="74" cy="107" r="1"/><circle cx="74" cy="41" r="1"/><circle cx="16" cy="107" r="1"/>
  </g></svg>`;

export function mountTarot(container, { onRead, onSave, isSaved }) {
  let count = 1;
  let deck;
  let picks;
  let record;

  container.innerHTML = `<div class="tarot-page">
    <section class="tarot-guide" aria-labelledby="tarot-guide-title">
      <div class="tarot-guide-lead"><div><h2 id="tarot-guide-title">Lần đầu xem Tarot?</h2>
        <p>Tarot dùng hình ảnh trên lá bài để bạn suy nghĩ về một câu hỏi. Ở đây, bộ Ẩn chính gồm 22 lá vẽ những bước ngoặt quen thuộc như bắt đầu một việc, đứng trước lựa chọn hay đổi hướng.</p></div>
        <div class="tarot-guide-question"><h3>Bắt đầu từ một câu hỏi</h3>
        <p>Chọn một tình huống cụ thể và hỏi về điều mình có thể làm. Nếu sắp vào nhóm mới, thử hỏi <em>“Mình có thể bắt chuyện thế nào trong buổi đầu?”</em></p></div></div>
      <details class="tarot-guide-more"><summary>Cách chọn một lá, ba lá và đọc kết quả ${icon('down', 15)}</summary>
        <div class="tarot-guide-body"><div><h3>Khi nào nên rút một lá?</h3>
          <p>Chọn <strong>Một lá</strong> để tập trung vào một ý. Với câu hỏi về nhóm mới, nếu rút Pháp Sư, hãy nghĩ xem bạn đã có sẵn sở thích hay kỹ năng nào để làm quen. Chẳng hạn, bạn có thể rủ một người cùng chơi trò cả hai thích.</p>
          <h3>Lưu và xem lại</h3>
          <p>Trải bài hoàn tất sẽ xuất hiện trong <a href="${import.meta.env.BASE_URL}#lich-su">Lịch sử tra cứu</a> trên trình duyệt này. Bấm <strong>Lưu trải bài</strong> để đánh dấu trong mục Đã lưu. <strong>Rút bài mới</strong> sẽ trộn bộ bài và bắt đầu lượt khác.</p></div>
          <div><h3>Ba lá kể một câu chuyện thế nào?</h3>
          <p>Chọn <strong>Ba lá</strong> rồi lần lượt chọn ba lá đang úp. Với cùng câu hỏi về nhóm mới, một trải bài có thể đọc như sau.</p>
          <ol class="tarot-position-list"><li><strong>Chuyện đã qua</strong> xem điều còn ảnh hưởng từ trước. Nếu gặp Ẩn Sĩ, bạn có thể nhớ lại thói quen đứng riêng quan sát khi đến chỗ lạ.</li>
          <li><strong>Hiện tại</strong> gợi điều đang có lúc này. Pháp Sư có thể nhắc bạn rằng mình và một người trong nhóm cùng mê trò chơi bàn.</li>
          <li><strong>Hướng đi</strong> gợi một bước có thể thử. Kẻ Khờ có thể là lời nhắc chủ động hỏi người ấy về trò họ thích nhất.</li></ol></div>
        </div>
      </details>
      ${libraryMarkup()}
    </section>
    <section class="tarot-table" aria-label="Bàn trải bài">
      <div class="tarot-toolbar">
        <span class="tarot-deck-label">${icon('star', 16)} Bộ Ẩn chính <i></i> 22 lá</span>
        <div class="tarot-modes" role="group" aria-label="Chọn kiểu trải bài">
          <button class="tarot-mode" type="button" data-count="1" aria-pressed="true">Một lá</button>
          <button class="tarot-mode" type="button" data-count="3" aria-pressed="false">Ba lá</button>
        </div>
      </div>
      <div class="tarot-stage"></div>
      <div class="tarot-table-foot"><a href="${import.meta.env.BASE_URL}#lich-su">Lịch sử tra cứu ${icon('right', 14)}</a>
        <button type="button" class="tarot-redraw">Trộn lại bài</button></div>
    </section>
    <div class="tarot-details"></div>
  </div>`;
  const stage = container.querySelector('.tarot-stage');
  const details = container.querySelector('.tarot-details');
  const redraw = container.querySelector('.tarot-redraw');
  activateLibrary(container);

  function instructions() {
    if (count === 1) return 'Giữ câu hỏi trong đầu và chọn một lá đang úp. Ý nghĩa của lá sẽ hiện bên dưới.';
    return 'Chọn lá ' + (picks.length + 1) + ' / 3 cho “' + positions[3][picks.length] + '”. ' + [
      'Lá đầu gợi điều còn ảnh hưởng từ trước.',
      'Lá thứ hai gợi điều đang diễn ra.',
      'Lá cuối gợi một bước có thể thử.',
    ][picks.length];
  }

  function startRound() {
    deck = shuffleDeck().slice(0, 7);
    picks = [];
    record = null;
    for (const mode of container.querySelectorAll('.tarot-mode')) {
      mode.setAttribute('aria-pressed', String(Number(mode.dataset.count) === count));
    }
    details.replaceChildren();
    redraw.textContent = 'Trộn lại bài';
    stage.innerHTML = `<h2 class="tarot-prompt" tabindex="-1">${count === 1 ? 'Rút một lá Tarot' : 'Trải bài ba lá'}</h2>
      <p class="tarot-instruction" aria-live="polite">${instructions()}</p>
      <div class="tarot-fan" aria-label="Các lá bài đang úp">${deck.map((_, i) =>
        `<button type="button" class="tarot-pick" data-index="${i}" aria-label="Chọn lá bài thứ ${i + 1}"
          style="--angle:${(i - 3) * 6}deg;--lift:${Math.abs(i - 3) ** 2 * 2}px">${cardBack}</button>`).join('')}</div>`;
  }

  function showReading(cards) {
    const labels = positions[count];
    redraw.textContent = 'Rút bài mới';
    stage.innerHTML = `<h2 class="tarot-prompt" tabindex="-1">${count === 1 ? 'Lá bài của bạn' : 'Ba lá bài của bạn'}</h2>
      <div class="tarot-faces">${cards.map((card, i) => `<figure class="tarot-face">
        <img src="${card.image}" alt="${card.name} — ${card.english}"><figcaption>${labels[i]}</figcaption>
      </figure>`).join('')}</div>`;
    details.innerHTML = `<section class="tarot-reading" aria-label="Luận giải Tarot">
      <div class="tarot-reading-head"><h2>Luận giải trải bài</h2>
        <button type="button" class="tarot-save"></button></div>
      ${tarotSpreadGuide(cards)}${tarotNotes(cards)}
      <p class="tarot-save-status" role="status"></p></section>`;
    const save = details.querySelector('.tarot-save');
    const currentRecord = record;
    function updateSavedState() {
      const saved = isSaved(currentRecord.id);
      save.disabled = saved;
      save.innerHTML = icon(saved ? 'check' : 'bookmark', 16) + (saved ? ' Đã lưu trải bài' : ' Lưu trải bài');
    }
    updateSavedState();
    save.addEventListener('click', async () => {
      save.disabled = true;
      try {
        await onSave(currentRecord);
      } catch {
        // A blocked storage backend may leave the reading available only for this visit.
      }
      updateSavedState();
      if (!save.disabled && save.isConnected) details.querySelector('.tarot-save-status').textContent = 'Chưa lưu được trải bài. Bạn có thể thử lại.';
    });
    stage.querySelector('h2').focus({ preventScroll: true });
  }

  container.querySelector('.tarot-table').addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.matches('.tarot-mode')) {
      const next = Number(button.dataset.count);
      if (next !== count) { count = next; startRound(); }
      return;
    }
    if (button === redraw) {
      startRound();
      stage.querySelector('h2').focus();
      return;
    }
    if (!button.matches('.tarot-pick') || record || button.disabled) return;
    const index = Number(button.dataset.index);
    picks.push(deck[index]);
    button.disabled = true;
    if (picks.length === count) {
      record = spreadRecord(picks);
      onRead?.(record);
      showReading(picks);
    } else {
      button.setAttribute('aria-label', 'Đã chọn cho vị trí ' + positions[count][picks.length - 1]);
      button.innerHTML = `<img class="tarot-picked-front" src="${deck[index].image}" alt="${deck[index].name}">`;
      stage.querySelector('.tarot-instruction').textContent = instructions();
      stage.querySelector('.tarot-pick:enabled').focus({ preventScroll: true });
    }
  });
  startRound();
}
