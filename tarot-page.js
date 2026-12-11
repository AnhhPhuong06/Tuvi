import './tarot-page.css';
import { icon } from './icons.js';
import { TAROT_DECK } from './tarot-deck.js';

const positions = {
  1: ['Thông điệp dành cho bạn'],
  3: ['Chuyện đã qua', 'Hiện tại', 'Hướng đi'],
};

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
  const summary = single ? 'Một lá bài để soi chiếu câu hỏi bạn đang nghĩ tới.'
    : 'Ba lá gợi mở cách nhìn lại chuyện đã qua, hiểu hiện tại và cân nhắc bước tiếp theo.';
  const sections = cards.map((card, index) => ({
    title: positions[cards.length][index] + ' · ' + card.name,
    text: card.meaning + '\n\n' + card.reflection,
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
    <section class="tarot-table" aria-label="Bàn trải bài">
      <div class="tarot-toolbar">
        <span class="tarot-deck-label">${icon('star', 16)} Bộ Ẩn chính <i></i> 22 lá</span>
        <div class="tarot-modes" role="group" aria-label="Chọn kiểu trải bài">
          <button class="tarot-mode" type="button" data-count="1" aria-pressed="true">Một lá</button>
          <button class="tarot-mode" type="button" data-count="3" aria-pressed="false">Ba lá</button>
        </div>
      </div>
      <div class="tarot-stage"></div>
      <div class="tarot-table-foot"><a href="#lich-su">Lịch sử tra cứu ${icon('right', 14)}</a>
        <button type="button" class="tarot-redraw">Trộn lại bài</button></div>
    </section>
    <div class="tarot-details"></div>
  </div>`;
  const stage = container.querySelector('.tarot-stage');
  const details = container.querySelector('.tarot-details');
  const redraw = container.querySelector('.tarot-redraw');

  function instructions() {
    if (count === 1) return 'Nghĩ về câu hỏi của bạn, rồi chọn một lá đang úp.';
    return 'Chọn lá ' + (picks.length + 1) + ' / 3 cho vị trí “' + positions[3][picks.length] + '”.';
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
      <div class="tarot-notes">${cards.map((card, i) => `<article class="tarot-interpretation">
        <div class="tarot-note-heading"><span class="tarot-position">${labels[i]}</span><h3>${card.name}</h3><i lang="en">${card.english}</i></div>
        <div class="tarot-text"><p>${card.meaning}</p><p class="tarot-reflection">${icon('star', 15)}<em>${card.reflection}</em></p></div>
      </article>`).join('')}</div><p class="tarot-save-status" role="status"></p></section>`;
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
