import './reading-page.css';
import { canChiYear, dateKey, solarToLunar, vietnamToday } from './calendar.js';
import { icon, motif } from './icons.js';
import { getBirthReading, getCompatibility, getDailyReading, SIGNS } from './readings.js';
import { explainReading } from './reading-explanations.js';

const pageContent = {
  life: {
    formTitle: 'Thông tin ngày sinh',
    submit: 'Xem luận giải',
    emptyTitle: 'Luận giải theo ngày sinh',
    emptyText: 'Chọn ngày sinh để tìm hiểu con giáp, tính cách và đường tình duyên của bạn.',
  },
  daily: {
    formTitle: 'Chọn tuổi và ngày',
    submit: 'Xem tử vi',
  },
  match: {
    formTitle: 'Năm sinh của hai người',
    submit: 'Xem độ hợp tuổi',
    emptyTitle: 'Luận giải tuổi đôi lứa',
    emptyText: 'Nhập hai năm sinh âm lịch để tìm hiểu cách hai tuổi trò chuyện và đồng hành.',
  },
};

function indexForYear(year) {
  return ((year - 4) % 12 + 12) % 12;
}

function displayDate(key) {
  return key.split('-').reverse().join('/');
}

function fieldsFor(kind, today, lastLunarYear) {
  if (kind === 'life') {
    return `<div class="birth-field">
      <label class="read-field" for="birth-date">Ngày sinh dương lịch
        <input id="birth-date" type="date" name="birth" min="0001-01-01" max="${today}" required autocomplete="bday" aria-describedby="birth-hint">
      </label>
      <p id="birth-hint">${icon('moon', 14)} Ngày sinh được tự động đổi sang âm lịch.</p>
    </div>`;
  }
  if (kind === 'daily') {
    return `<label class="read-field">Con giáp của bạn
      <span class="read-select">
        <select name="sign">${SIGNS.map((name, index) => `<option value="${index}">Tuổi ${name}</option>`).join('')}</select>
        ${icon('down', 16)}
      </span>
    </label>
    <label class="read-field">Ngày xem
      <input type="date" name="day" min="0001-01-01" max="9999-12-31" value="${today}" required>
    </label>`;
  }
  return `<label class="read-field">Năm sinh âm lịch của bạn
    <input type="number" name="first" min="1" max="${lastLunarYear}" step="1" inputmode="numeric" placeholder="Ví dụ 1996" required>
  </label>
  <label class="read-field">Năm sinh âm lịch của người ấy
    <input type="number" name="second" min="1" max="${lastLunarYear}" step="1" inputmode="numeric" placeholder="Ví dụ 1998" required>
  </label>`;
}

function makeRecord(kind, fields) {
  if (kind === 'life') {
    const key = fields.birth.value;
    const [year, month, day] = key.split('-').map(Number);
    const lunar = solarToLunar(day, month, year);
    const reading = getBirthReading(indexForYear(lunar.year));
    const subtitle = `Sinh ngày ${displayDate(key)} · Âm lịch ${lunar.day}/${lunar.month}${lunar.leap ? ' nhuận' : ''}, năm ${canChiYear(lunar.year)}`;
    return { id: 'life-' + key, kind, title: reading.title, subtitle, reading };
  }
  if (kind === 'daily') {
    const sign = Number(fields.sign.value);
    const key = fields.day.value;
    const reading = getDailyReading(sign, key);
    return { id: `daily-${sign}-${key}`, kind, title: reading.title, subtitle: `Ngày ${displayDate(key)}`, reading };
  }
  const first = fields.first.valueAsNumber;
  const second = fields.second.valueAsNumber;
  const reading = getCompatibility(indexForYear(first), indexForYear(second));
  const subtitle = `${canChiYear(first)} (${first}) · ${canChiYear(second)} (${second})`;
  return { id: `match-${first}-${second}`, kind, title: reading.title, subtitle, reading };
}

export function insertReadingExplanation(summary, record, headingTag = 'h3') {
  const explanations = explainReading(record);
  if (!explanations.length) return;

  const section = document.createElement('section');
  section.className = 'reading-explanation';
  const heading = document.createElement(headingTag);
  heading.innerHTML = icon('compass', 20) + 'Hiểu kết quả của bạn';
  const list = document.createElement('dl');
  for (const { title, text } of explanations) {
    const term = document.createElement('dt');
    term.textContent = title;
    const detail = document.createElement('dd');
    detail.textContent = text;
    list.append(term, detail);
  }
  section.append(heading, list);
  summary.after(section);
}

function readResult(panel, record, { onSave, isSaved }) {
  const { kind, reading, subtitle } = record;
  const saved = isSaved(record.id);
  panel.innerHTML = `<header class="read-result-head">
      <span class="read-result-symbol">${motif(kind)}</span>
      <div><h2 tabindex="-1">${reading.title}</h2><p>${subtitle}</p></div>
    </header>
    <p class="read-summary">${reading.summary}</p>
    <div class="read-sections">
      ${reading.sections.map(({ title, text }) => `<section><h3>${title}</h3><p>${text}</p></section>`).join('')}
    </div>
    ${reading.color ? `<div class="read-details">
      <span><b>Sắc màu</b> ${reading.color}</span><span><b>Con số may mắn</b> ${reading.number}</span>
    </div>` : ''}
    <div class="read-actions">
      <button type="button" class="read-save" ${saved ? 'disabled' : ''}>
        ${icon(saved ? 'check' : 'bookmark', 16)} ${saved ? 'Đã lưu luận giải' : 'Lưu luận giải'}
      </button>
      <span class="read-save-note" role="status"></span>
    </div>`;
  insertReadingExplanation(panel.querySelector('.read-summary'), record);
  const save = panel.querySelector('.read-save');
  save.addEventListener('click', async () => {
    save.disabled = true;
    try {
      await onSave(record);
      if (isSaved(record.id)) {
        save.innerHTML = `${icon('check', 16)} Đã lưu luận giải`;
      } else {
        save.disabled = false;
        panel.querySelector('.read-save-note').textContent = 'Chưa lưu được. Bạn có thể thử lại.';
      }
    } catch {
      save.disabled = false;
      panel.querySelector('.read-save-note').textContent = 'Chưa lưu được. Bạn có thể thử lại.';
    }
  });
}

function validationMessage(field) {
  const { validity, name } = field;
  if (name === 'birth' && validity.rangeOverflow) return 'Ngày sinh cần là hôm nay hoặc một ngày trước đó.';
  if (name === 'first' || name === 'second') {
    const person = name === 'first' ? 'bạn' : 'người ấy';
    if (validity.valueMissing && !validity.badInput) return `Vui lòng nhập năm sinh âm lịch của ${person}.`;
    return `Năm sinh âm lịch của ${person} cần là số nguyên từ 1 đến ${field.max}.`;
  }
  return name === 'birth' ? 'Vui lòng nhập ngày sinh dương lịch hợp lệ.' : 'Vui lòng chọn ngày xem hợp lệ.';
}

export function mountReading(container, kind, actions) {
  const config = pageContent[kind];
  const now = vietnamToday();
  const today = dateKey(now);
  const lastLunarYear = solarToLunar(now.day, now.month, now.year).year;
  const errorId = 'read-error-' + kind;
  const isBirth = kind === 'life';
  const heading = isBirth
    ? `<header class="birth-heading"><div class="birth-heading-mark">${icon('calendar', 20)}</div>
        <h2>${config.formTitle}</h2><span class="birth-seal">${motif('life')}</span></header>`
    : `<h2>${config.formTitle}</h2>`;
  container.innerHTML = `<div class="read-layout${isBirth ? ' birth-layout' : ''}">
    <form class="read-form" novalidate>
      ${heading}
      <div class="read-form-body">
        ${fieldsFor(kind, today, lastLunarYear)}
        <p class="read-error" id="${errorId}" role="alert"></p>
        <button class="read-submit" type="submit">${config.submit} ${icon('arrow', 17)}</button>
        ${isBirth ? `<a class="birth-history" href="${import.meta.env.BASE_URL}#lich-su">Lịch sử tra cứu ${icon('right', 14)}</a>` : ''}
      </div>
    </form>
    <article class="read-result" aria-label="Luận giải"></article>
  </div>`;
  const form = container.querySelector('.read-form');
  const panel = container.querySelector('.read-result');
  const error = form.querySelector('.read-error');
  if (kind === 'daily') {
    readResult(panel, makeRecord(kind, form.elements), actions);
  } else {
    panel.innerHTML = `<div class="read-empty"><span class="read-empty-symbol">${motif(kind)}</span>
      <h2>${config.emptyTitle}</h2><p>${config.emptyText}</p></div>`;
  }
  const clearError = () => {
    const field = form.querySelector('[aria-invalid="true"]');
    if (field) {
      field.removeAttribute('aria-invalid');
      if (field.name === 'birth') field.setAttribute('aria-describedby', 'birth-hint');
      else field.removeAttribute('aria-describedby');
    }
    error.textContent = '';
  };
  form.addEventListener('input', event => {
    if (event.target.hasAttribute('aria-invalid')) clearError();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    clearError();
    const invalid = form.querySelector(':invalid');
    if (invalid) {
      error.textContent = validationMessage(invalid);
      invalid.setAttribute('aria-invalid', 'true');
      invalid.setAttribute('aria-describedby', invalid.name === 'birth' ? errorId + ' birth-hint' : errorId);
      invalid.focus();
      return;
    }
    const record = makeRecord(kind, form.elements);
    readResult(panel, record, actions);
    actions.onRead?.(record);
    panel.querySelector('h2').focus();
  });
}
