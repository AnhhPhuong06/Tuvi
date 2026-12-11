import '@fontsource-variable/dm-sans/wght.css';
import '@fontsource-variable/playfair-display/wght.css';
import '@fontsource-variable/playfair-display/wght-italic.css';
import './style.css';
import heroArt from './assets/hero-art.webp';
import { icon, motif } from './icons.js';
import { vietnamToday, solarToLunar, canChiYear, canChiDay, canChiMonth, dateKey } from './calendar.js';
import { mountCalendar } from './calendar-page.js';
import { insertReadingExplanation, mountReading } from './reading-page.js';
import { mountTarot, tarotNotes, tarotSpreadGuide } from './tarot-page.js';
import { TAROT_DECK } from './tarot-deck.js';
import { HISTORY_PREFIX, clearHistory, listHistory, recordHistory, removeHistory } from './reading-history.js';
import { categories, homePage, publicPages } from './site-pages.js';
import { setPageHead } from './site-head.js';

const base = import.meta.env.BASE_URL;
function pagePath(slug) {
  return slug ? base + slug + '/' : base;
}
function pageAt(pathname) {
  const path = pathname.replace(/\/index\.html$/, '/').replace(/\/$/, '');
  return publicPages.find(page => pagePath(page.slug).slice(0, -1) === path);
}
function isLibrary(fragment) {
  return fragment === 'lich-su' || fragment === 'da-luu' || fragment.startsWith('bai-luu/') || fragment.startsWith('lich-su/');
}
const main = document.querySelector('main');
const menuToggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('category-menu');
const menuWrap = menu.closest('details');
const storeKey = 'huyen-cac.saved.v1';
const weekdays = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
function readSaved() {
  try {
    const stored = JSON.parse(localStorage.getItem(storeKey) || '[]');
    return Array.isArray(stored) ? stored.filter(item => typeof item?.id === 'string' && Array.isArray(item.reading?.sections) && categories.some(c => c.kind === item.kind)) : [];
  } catch { return []; }
}
let saved = readSaved();

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
}

document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); });
document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});
menu.innerHTML = categories.map(cat => `<a href="${pagePath(cat.slug)}" class="theme-${cat.kind}"><span class="menu-icon">${icon(cat.icon)}</span>${cat.title}</a>`).join('');
document.addEventListener('click', event => {
  if (!menuWrap.contains(event.target) || event.target.closest('.dropdown a')) menuWrap.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuWrap.open) {
    menuWrap.open = false;
    menuToggle.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!menuWrap.contains(event.target)) menuWrap.open = false;
});
let toastTimer;
function message(text) {
  const toast = document.querySelector('.toast');
  toast.textContent = text;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2400);
}
function showCount() {
  const count = document.querySelector('.saved-count');
  count.hidden = saved.length === 0;
  count.textContent = saved.length;
}
function persist() {
  try { localStorage.setItem(storeKey, JSON.stringify(saved)); } catch {
    message('Bài xem được giữ trong phiên này. Trình duyệt chưa cho phép lưu lâu dài.');
  }
  showCount();
}
function saveReading(record) {
  if (saved.some(item => item.id === record.id)) return;
  saved.unshift(record);
  message('Đã thêm bài xem vào mục Đã lưu.');
  persist();
}
function sectionMark(label) {
  return `<div class="eyebrow"><span class="mark-line"></span>${label}</div>`;
}
function card(category) {
  return `<a class="category-card theme-${category.kind}" href="${pagePath(category.slug)}">
    <div class="card-top"><span class="motif-holder">${motif(category.kind)}</span><span class="card-arrow">${icon('up-right', 17)}</span></div>
    <h3>${category.title}</h3><p>${category.text}</p>
    <div class="card-foot"><span class="tiny-dot"></span>${category.note}</div>
  </a>`;
}
function dailyAlmanac() {
  const today = vietnamToday();
  const {day, month, year} = today;
  const lunar = solarToLunar(day, month, year);
  const weekday = weekdays[new Date(dateKey(today) + 'T12:00:00Z').getUTCDay()];
  return `<section class="almanac" aria-labelledby="almanac-title">
    <div class="almanac-heading"><div class="almanac-title"><span class="almanac-symbol">${icon('calendar', 20)}</span><h2 id="almanac-title">Lịch âm hôm nay</h2></div><a href="${pagePath('lich-am-duong')}">Xem lịch tháng ${icon('arrow', 16)}</a></div>
    <div class="almanac-body"><div class="today-block"><span class="date-number">${String(day).padStart(2,'0')}</span><div><b>${weekday}</b><span>Tháng ${month} năm ${year}</span></div></div>
    <div class="almanac-value"><span>Ngày âm lịch</span><b>${lunar.day} tháng ${lunar.month}${lunar.leap ? ' nhuận' : ''}</b></div>
    <div class="almanac-value"><span>Can Chi ngày</span><b>${canChiDay(day, month, year)}</b></div>
    <div class="almanac-value"><span>Can Chi tháng</span><b>${canChiMonth(lunar.month, lunar.year)}</b></div>
    <div class="almanac-value"><span>Năm âm lịch</span><b>${canChiYear(lunar.year)}</b></div></div>
  </section>`;
}
function home() {
  return `<section class="hero"><div class="hero-art"><img src="${heroArt}" alt="Tranh khắc hạc bay trước mặt trống đồng, phía dưới là núi và mây." fetchpriority="high"></div>
    <div class="wrap hero-inner"><div class="hero-copy">
    <div class="hero-kicker">${icon('star', 15)}<span>TỬ VI PHƯƠNG ĐÔNG</span><i></i></div>
    <h1>Khám phá vận mệnh,<br><em>thấu hiểu bản thân.</em></h1>
    <p>Tra cứu tử vi, xem tuổi hợp và khám phá lịch âm dương<br class="desktop-break"> theo văn hóa phương Đông.</p>
    <div class="hero-actions"><a class="primary-btn" href="${pagePath('tu-vi-tron-doi')}">Xem tử vi của tôi ${icon('arrow', 17)}</a><a class="secondary-btn" href="${base}#danh-muc">${icon('grid', 16)} Danh mục tra cứu</a></div>
    </div></div></section>
    <div class="wrap home-lower"><section id="danh-muc" class="categories" aria-labelledby="categories-title">
      ${sectionMark('KHÁM PHÁ')}<div class="section-heading"><h2 id="categories-title">Danh mục tra cứu</h2><span class="heading-rule"></span><span class="heading-flower">✧</span></div>
      <div class="card-grid">${categories.map(card).join('')}</div>
    </section>${dailyAlmanac()}</div>`;
}
function pageFrame(title, description, inner, category) {
  return `<div class="wrap subpage"><nav class="breadcrumbs" aria-label="Đường dẫn"><a href="${base}">Trang chủ</a>${icon('right', 13)}<span>${esc(title)}</span></nav>
    <div class="page-intro ${category ? 'theme-' + category.kind : ''}">${category ? '<span class="intro-motif">' + motif(category.kind) + '</span>' : ''}
    <div><h1>${esc(title)}</h1><p>${esc(description)}</p></div></div>${inner}</div>`;
}
const viewedTime = new Intl.DateTimeFormat('vi-VN', {dateStyle: 'short', timeStyle: 'short'});
function libraryPage(inHistory) {
  const entries = inHistory ? listHistory() : saved;
  const path = inHistory ? 'lich-su' : 'bai-luu';
  const heading = inHistory ? 'Lịch sử tra cứu' : 'Bài xem đã lưu';
  const description = inHistory ? 'Những luận giải bạn đã xem trên trình duyệt này, theo lần tra cứu gần nhất.' : 'Đọc lại những bài xem bạn đã lưu trên trình duyệt này.';
  const removeText = inHistory ? 'Xóa khỏi lịch sử' : 'Bỏ lưu';
  const tools = inHistory && entries.length ? `<div class="history-toolbar"><span>${entries.length} bài đã xem</span><button type="button" class="clear-history">${icon('trash',15)} Xóa toàn bộ</button></div>` : '';
  const list = entries.length ? '<div class="saved-list">' + entries.map(item => {
    const cat = categories.find(c => c.kind === item.kind);
    const time = inHistory ? `<time class="history-time" datetime="${new Date(item.viewedAt).toISOString()}">${icon('history',13)} ${viewedTime.format(item.viewedAt)}</time>` : '';
    return `<article class="saved-item theme-${cat.kind}"><span class="saved-motif">${motif(cat.kind)}</span><a href="#${path}/${encodeURIComponent(item.id)}"><small>${cat.title}</small><h2>${esc(item.title)}</h2><p>${esc(item.subtitle)}</p>${time}</a><button type="button" class="icon-button remove-saved" data-id="${esc(item.id)}" aria-label="${removeText} ${esc(item.title)}">${icon('trash')}</button></article>`;
  }).join('') + '</div>' : `<section class="empty-state"><span class="empty-icon">${icon(inHistory ? 'history' : 'bookmark',28)}</span><h2>${inHistory ? 'Bạn chưa có lịch sử tra cứu' : 'Bạn chưa lưu bài xem nào'}</h2><p>${inHistory ? 'Sau khi bạn xem tử vi, tuổi hợp hoặc Tarot, kết quả sẽ xuất hiện tại đây.' : 'Nhấn nút lưu ở phần kết quả để có thể đọc lại tại đây.'}</p><a class="primary-btn" href="#danh-muc">Khám phá danh mục ${icon('arrow',16)}</a></section>`;
  main.innerHTML = pageFrame(heading, description, tools + list);
  main.querySelectorAll('.remove-saved').forEach(button => button.addEventListener('click', () => {
    if (inHistory) {
      removeHistory(button.dataset.id);
    } else {
      saved = saved.filter(item => item.id !== button.dataset.id);
      persist();
    }
    libraryPage(inHistory);
    message(inHistory ? 'Đã xóa bài xem khỏi lịch sử.' : 'Đã bỏ lưu bài xem.');
  }));
  main.querySelector('.clear-history')?.addEventListener('click', () => {
    if (window.confirm('Xóa toàn bộ lịch sử tra cứu trên trình duyệt này?')) {
      clearHistory();
      libraryPage(true);
      message('Đã xóa lịch sử tra cứu.');
    }
  });
}
function savedArticle(item, inHistory) {
  const reading = item.reading;
  const cat = categories.find(c => c.kind === item.kind);
  const cards = item.kind === 'tarot' && Array.isArray(reading.cardIds)
    ? reading.cardIds.map(id => TAROT_DECK.find(card => card.id === id)).filter(Boolean) : [];
  const artwork = cards.length ? `<div class="archived-cards">${cards.map(card => `<figure><img src="${card.image}" alt="Hình minh họa lá ${esc(card.name)}"><figcaption>${esc(card.name)}</figcaption></figure>`).join('')}</div>` : '';
  const notes = (tarotSpreadGuide(cards) + tarotNotes(cards)) || reading.sections.map(s => `<section><h2>${esc(s.title)}</h2><p>${esc(s.text)}</p></section>`).join('');
  const article = `<article class="saved-article${cards.length ? ' tarot-page' : ''}">${artwork}<p class="article-summary">${esc(reading.summary)}</p>${notes}
    ${reading.color ? '<p class="article-facts">Sắc màu trong ngày · ' + esc(reading.color) + ' &nbsp; | &nbsp; Con số trong ngày · ' + esc(reading.number) + '</p>' : ''}<a class="secondary-btn" href="${inHistory ? '#lich-su' : '#da-luu'}">${icon('left',16)} ${inHistory ? 'Về lịch sử tra cứu' : 'Về danh sách đã lưu'}</a></article>`;
  main.innerHTML = pageFrame(item.title, item.subtitle, article, cat);
  insertReadingExplanation(main.querySelector('.article-summary'), item, 'h2');
}
function lookupGuide(kind) {
  if (kind === 'life') {
    return `<section class="lookup-guide"><h2>Vì sao cần ngày sinh dương lịch?</h2>
      <p>Huyền Các đổi ngày sinh của bạn sang âm lịch để xác định năm Can Chi và con giáp. Hai người sinh cùng năm dương lịch vẫn có thể khác tuổi âm nếu một người sinh trước Tết Nguyên đán và người kia sinh sau Tết.</p>
      <p>Ví dụ, ngày 9 tháng 2 năm 2024 còn thuộc năm Quý Mão. Sang ngày 10 tháng 2, tức mùng một Tết, năm âm lịch đã là Giáp Thìn. Bạn có thể <a href="${pagePath('lich-am-duong')}">đối chiếu ngày sinh trên lịch âm dương</a>.</p></section>`;
  }
  if (kind === 'match') {
    return `<section class="lookup-guide"><h2>Đối chiếu tuổi của hai người như thế nào?</h2>
      <p>Điền năm sinh âm lịch của mỗi người bằng số, chẳng hạn 1996. Công cụ xác định địa chi của từng năm rồi đối chiếu hai con giáp theo quan niệm dân gian. Ví dụ, Tý và Sửu là một cặp lục hợp, tên gọi cho hai tuổi được xem là bổ trợ cho nhau.</p>
      <p>Nếu một trong hai người sinh gần Tết, bạn có thể <a href="${pagePath('tu-vi-tron-doi')}">kiểm tra con giáp theo ngày sinh</a> trước. Phần luận giải có gợi ý trò chuyện để hai bạn đối chiếu với trải nghiệm của mình.</p></section>`;
  }
  if (kind === 'calendar') {
    return `<section class="lookup-guide"><h2>Cách đọc lịch âm dương</h2>
      <p>Chọn một ngày trên lịch tháng hoặc nhập ngày dương lịch vào ô “Chọn ngày”. Số lớn trong mỗi ô là ngày dương, số nhỏ bên dưới là ngày âm. Ngày đầu tháng âm được ghi kèm số tháng, chẳng hạn 1/8 là mùng một tháng Tám âm lịch.</p>
      <p>Bảng chi tiết cho biết tên Can Chi của ngày, tháng và năm theo lịch Việt Nam (UTC+7). Can Chi ghép một thiên can với một địa chi, như năm Giáp Thìn. Khi có hai tháng âm cùng số, chữ “nhuận” giúp bạn phân biệt tháng thứ hai.</p></section>`;
  }
  if (kind === 'daily') {
    return `<section class="lookup-guide"><h2>Cách xem tử vi hằng ngày theo con giáp</h2>
      <p>Chọn con giáp của bạn, chọn ngày dương lịch muốn tra rồi nhấn “Xem tử vi”. Kết quả gồm luận giải về công việc và tình cảm, một gợi ý dành cho ngày đã chọn, cùng sắc màu và con số đi kèm.</p>
      <p>Con giáp được tính theo năm âm lịch. Nếu sinh vào tháng Một hoặc tháng Hai dương lịch và chưa rõ mình thuộc tuổi nào, bạn có thể <a href="${pagePath('tu-vi-tron-doi')}">tra con giáp theo ngày sinh</a> trước.</p></section>`;
  }
  return '';
}
let lastRenderedUrl;
function render() {
  let route = location.hash.slice(1);
  const legacy = route === 'trang-chu' ? homePage : categories.find(page => page.slug === route);
  if (legacy) {
    history.replaceState(null, '', pagePath(legacy.slug) + location.search);
    route = '';
  } else if ((isLibrary(route) || route === 'danh-muc') && location.pathname !== base) {
    history.replaceState(null, '', base + location.search + location.hash);
  }
  lastRenderedUrl = location.href;
  const page = pageAt(location.pathname) || homePage;
  const cat = page.kind ? page : null;
  menuWrap.open = false;
  document.querySelectorAll('[aria-current="page"]').forEach(el => el.removeAttribute('aria-current'));
  let activeNav;
  setPageHead(document, page, heroArt);
  document.querySelector('meta[data-local-view]')?.remove();
  if (cat) {
    main.innerHTML = pageFrame(cat.title, cat.text, '<div id="service-content"></div>' + lookupGuide(cat.kind), cat);
    const container = document.getElementById('service-content');
    if (cat.kind === 'calendar') {
      mountCalendar(container);
      activeNav = '[data-nav="calendar"]';
    } else {
      const actions = {onRead: recordHistory, onSave: saveReading, isSaved: id => saved.some(item => item.id === id)};
      if (cat.kind === 'tarot') mountTarot(container, actions);
      else mountReading(container, cat.kind, actions);
      activeNav = '.menu-toggle';
    }
  } else if (isLibrary(route)) {
    const inHistory = route === 'lich-su' || route.startsWith('lich-su/');
    const entries = inHistory ? listHistory() : saved;
    let item;
    if (route.includes('/')) {
      try { item = entries.find(r => r.id === decodeURIComponent(route.slice(route.indexOf('/') + 1))); } catch { /* Unknown reading link. */ }
    }
    if (item) savedArticle(item, inHistory); else libraryPage(inHistory);
    document.title = (item?.title || (inHistory ? 'Lịch sử tra cứu' : 'Đã lưu')) + ' · Huyền Các';
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex';
    robots.setAttribute('data-local-view', '');
    document.head.append(robots);
    activeNav = inHistory ? '.history-nav' : '.saved-nav';
  } else {
    main.innerHTML = home();
    activeNav = '[data-nav="home"]';
  }
  document.querySelector(activeNav)?.setAttribute('aria-current', 'page');
  if (route === 'danh-muc') {
    requestAnimationFrame(() => document.getElementById('danh-muc')?.scrollIntoView({block: 'start'}));
  } else {
    window.scrollTo(0, 0);
    if (route === 'noi-dung') main.focus();
  }
}
// Direct requests use the static HTML files. In-page navigation keeps local reading state alive.
document.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest('a[href]');
  if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
  const url = new URL(link.href);
  if (url.origin !== location.origin || !pageAt(url.pathname)) return;
  event.preventDefault();
  if (url.href !== location.href) history.pushState(null, '', url);
  render();
  main.focus({preventScroll: true});
});
function restoreRoute() {
  if (location.href !== lastRenderedUrl) render();
}
window.addEventListener('popstate', restoreRoute);
window.addEventListener('hashchange', restoreRoute);
window.addEventListener('storage', event => {
  if (event.key === null || event.key.startsWith(HISTORY_PREFIX)) {
    if (location.hash === '#lich-su' || location.hash.startsWith('#lich-su/')) render();
  }
  if (event.key !== storeKey && event.key !== null) return;
  saved = readSaved();
  showCount();
  if (location.hash === '#da-luu' || location.hash.startsWith('#bai-luu/')) render();
});
showCount();
render();
