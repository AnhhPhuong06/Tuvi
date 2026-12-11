import './tarot-page.css';
import { icon } from './icons.js';
import { TAROT_DECK } from './tarot-deck.js';

const positions = {
  1: [
    { name: 'Thông điệp dành cho bạn', guide: 'Liên hệ hình ảnh trên lá bài với câu hỏi ban đầu. Chi tiết nào khiến bạn nghĩ đến chuyện của mình?' },
  ],
  3: [
    { name: 'Chuyện đã qua', guide: 'Đọc lá này như một lời gợi nhớ. Trải nghiệm hay thói quen nào từ trước vẫn đang ảnh hưởng đến cách bạn nhìn chuyện này?' },
    { name: 'Hiện tại', guide: 'Đối chiếu lá bài với điều đang diễn ra. Hôm nay bạn có cảm xúc, điều kiện hay sự hỗ trợ nào giống với hình ảnh trên lá?' },
    { name: 'Hướng đi', guide: 'Dùng lá này để nghĩ về một lựa chọn sắp tới. Bạn có thể thử bước nhỏ nào rồi quan sát xem điều gì thay đổi?' },
  ],
};

function interpretation(card) {
  return [
    { label: 'Ý nghĩa lá bài', text: card.meaning },
    { label: 'Ví dụ đời thường', text: card.example },
    { label: 'Câu hỏi dành cho bạn', text: card.reflection },
  ];
}

export function tarotNotes(cards) {
  const spread = positions[cards.length];
  if (!spread) return '';
  return `<div class="tarot-notes">${cards.map((card, i) => `<article class="tarot-interpretation">
    <div class="tarot-note-heading"><span class="tarot-position">${spread[i].name}</span>
      <h3>${card.name}</h3><i lang="en">${card.english}</i><p class="tarot-position-guide">${spread[i].guide}</p></div>
    <dl class="tarot-text">${interpretation(card).map(part => `<div><dt>${part.label}</dt><dd>${part.text}</dd></div>`).join('')}</dl>
  </article>`).join('')}</div>`;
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
    title: positions[cards.length][index].name + ' · ' + card.name,
    text: [positions[cards.length][index].guide, ...interpretation(card).map(part => part.label + '\n' + part.text)].join('\n\n'),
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

  function instructions() {
    if (count === 1) return 'Giữ câu hỏi trong đầu và chọn một lá đang úp. Ý nghĩa của lá sẽ hiện bên dưới.';
    return 'Chọn lá ' + (picks.length + 1) + ' / 3 cho “' + positions[3][picks.length].name + '”. ' + [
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
        <img src="${card.image}" alt="${card.name} — ${card.english}"><figcaption>${labels[i].name}</figcaption>
      </figure>`).join('')}</div>`;
    details.innerHTML = `<section class="tarot-reading" aria-label="Luận giải Tarot">
      <div class="tarot-reading-head"><h2>Luận giải trải bài</h2>
        <button type="button" class="tarot-save"></button></div>
      <p class="tarot-reading-intro">${record.reading.summary}</p>
      ${tarotNotes(cards)}<p class="tarot-save-status" role="status"></p></section>`;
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
      button.setAttribute('aria-label', 'Đã chọn cho vị trí ' + positions[count][picks.length - 1].name);
      button.innerHTML = `<img class="tarot-picked-front" src="${deck[index].image}" alt="${deck[index].name}">`;
      stage.querySelector('.tarot-instruction').textContent = instructions();
      stage.querySelector('.tarot-pick:enabled').focus({ preventScroll: true });
    }
  });
  startRound();
}
