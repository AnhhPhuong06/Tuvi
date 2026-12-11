import '@fontsource-variable/dm-sans/wght.css';
import '@fontsource-variable/playfair-display/wght.css';
import '@fontsource-variable/playfair-display/wght-italic.css';
import './style.css';
import heroArt from './assets/hero-art.webp';
import { icon, motif } from './icons.js';
import { vietnamToday, solarToLunar, canChiYear, canChiDay, canChiMonth, dateKey } from './calendar.js';
import { mountCalendar } from './calendar-page.js';
import { mountReading } from './reading-page.js';

const categories = [
  { kind: 'life', slug: 'tu-vi-tron-doi', title: 'Tử vi trọn đời', text: 'Tìm hiểu tính cách, công việc và tình duyên qua năm sinh của bạn.', note: 'Theo ngày sinh dương lịch', icon: 'compass' },
  { kind: 'daily', slug: 'tu-vi-hang-ngay', title: 'Tử vi hằng ngày', text: 'Khám phá vận trình trong ngày dành riêng cho 12 con giáp.', note: 'Chọn tuổi và ngày xem', icon: 'sun' },
  { kind: 'match', slug: 'xem-tuoi-hop', title: 'Xem tuổi hợp', text: 'Khám phá sự hòa hợp của hai người theo tuổi và địa chi.', note: 'Theo năm sinh âm lịch', icon: 'heart' },
  { kind: 'calendar', slug: 'lich-am-duong', title: 'Lịch âm dương', text: 'Đối chiếu ngày âm, ngày dương và tra cứu Can Chi mỗi ngày.', note: 'Lịch Việt Nam · UTC+7', icon: 'calendar' }
];
const main = document.querySelector('main');
const menuToggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('category-menu');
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
menu.innerHTML = categories.map(cat => `<a href="#${cat.slug}" class="theme-${cat.kind}"><span class="menu-icon">${icon(cat.icon)}</span>${cat.title}</a>`).join('');
function toggleMenu(open) {
  menu.hidden = !open;
  menuToggle.setAttribute('aria-expanded', String(open));
}
menuToggle.addEventListener('click', () => toggleMenu(menu.hidden));
document.addEventListener('click', event => {
  if (!event.target.closest('.menu-wrap') || event.target.closest('.dropdown a')) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menu.hidden) {
    toggleMenu(false);
    menuToggle.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.menu-wrap')) toggleMenu(false);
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
  return `<a class="category-card theme-${category.kind}" href="#${category.slug}">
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
    <div class="almanac-heading"><div class="almanac-title"><span class="almanac-symbol">${icon('calendar', 20)}</span><h2 id="almanac-title">Lịch âm hôm nay</h2></div><a href="#lich-am-duong">Xem lịch tháng ${icon('arrow', 16)}</a></div>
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
    <div class="hero-actions"><a class="primary-btn" href="#tu-vi-tron-doi">Xem tử vi của tôi ${icon('arrow', 17)}</a><a class="secondary-btn" href="#danh-muc">${icon('grid', 16)} Danh mục tra cứu</a></div>
    </div></div></section>
    <div class="wrap home-lower"><section id="danh-muc" class="categories" aria-labelledby="categories-title">
      ${sectionMark('KHÁM PHÁ')}<div class="section-heading"><h2 id="categories-title">Danh mục tra cứu</h2><span class="heading-rule"></span><span class="heading-flower">✧</span></div>
      <div class="card-grid">${categories.map(card).join('')}</div>
    </section>${dailyAlmanac()}</div>`;
}
function pageFrame(title, description, inner, category) {
  return `<div class="wrap subpage"><nav class="breadcrumbs" aria-label="Đường dẫn"><a href="#trang-chu">Trang chủ</a>${icon('right', 13)}<span>${esc(title)}</span></nav>
    <div class="page-intro ${category ? 'theme-' + category.kind : ''}">${category ? '<span class="intro-motif">' + motif(category.kind) + '</span>' : ''}
    <div><h1>${esc(title)}</h1><p>${esc(description)}</p></div></div>${inner}</div>`;
}
function savedPage() {
  const inner = saved.length ? '<div class="saved-list">' + saved.map(item => {
    const cat = categories.find(c => c.kind === item.kind);
    return `<article class="saved-item theme-${cat.kind}"><span class="saved-motif">${motif(cat.kind)}</span><a href="#bai-luu/${encodeURIComponent(item.id)}"><small>${cat.title}</small><h2>${esc(item.title)}</h2><p>${esc(item.subtitle)}</p></a><button type="button" class="icon-button remove-saved" data-id="${esc(item.id)}" aria-label="Bỏ lưu ${esc(item.title)}">${icon('trash')}</button></article>`;
  }).join('') + '</div>' : `<section class="empty-state"><span class="empty-icon">${icon('bookmark',28)}</span><h2>Bạn chưa lưu bài xem nào</h2><p>Nhấn “Lưu luận giải” ở phần kết quả để có thể đọc lại tại đây.</p><a class="primary-btn" href="#danh-muc">Khám phá danh mục ${icon('arrow',16)}</a></section>`;
  main.innerHTML = pageFrame('Bài xem đã lưu', 'Đọc lại những bài tử vi bạn đã lưu trên trình duyệt này.', inner);
  main.querySelectorAll('.remove-saved').forEach(button => button.addEventListener('click', () => {
    saved = saved.filter(item => item.id !== button.dataset.id);
    persist();
    savedPage();
    message('Đã bỏ lưu bài xem.');
  }));
}
function savedArticle(item) {
  const reading = item.reading;
  const cat = categories.find(c => c.kind === item.kind);
  const article = `<article class="saved-article"><p class="article-summary">${esc(reading.summary)}</p>${reading.sections.map(s => `<section><h2>${esc(s.title)}</h2><p>${esc(s.text)}</p></section>`).join('')}
    ${reading.color ? '<p class="article-facts">Sắc màu trong ngày · ' + esc(reading.color) + ' &nbsp; | &nbsp; Con số trong ngày · ' + esc(reading.number) + '</p>' : ''}<a class="secondary-btn" href="#da-luu">${icon('left',16)} Về danh sách đã lưu</a></article>`;
  main.innerHTML = pageFrame(item.title, item.subtitle, article, cat);
}
function render() {
  const route = location.hash.slice(1) || 'trang-chu';
  const cat = categories.find(c => c.slug === route);
  const isHome = ['trang-chu', 'danh-muc', 'noi-dung'].includes(route);
  toggleMenu(false);
  document.querySelectorAll('[aria-current="page"]').forEach(el => el.removeAttribute('aria-current'));
  let activeNav;
  let title;
  if (cat) {
    title = cat.title;
    main.innerHTML = pageFrame(cat.title, cat.text, '<div id="service-content"></div>', cat);
    const container = document.getElementById('service-content');
    if (cat.kind === 'calendar') {
      mountCalendar(container);
      activeNav = '[data-nav="calendar"]';
    } else {
      mountReading(container, cat.kind, {onSave: saveReading, isSaved: id => saved.some(item => item.id === id)});
      activeNav = '.menu-toggle';
    }
  } else if (route === 'da-luu' || route.startsWith('bai-luu/')) {
    let item;
    try { item = saved.find(r => r.id === decodeURIComponent(route.slice(8))); } catch { /* Unknown saved link. */ }
    if (item) savedArticle(item); else savedPage();
    title = item?.title || 'Đã lưu';
    activeNav = '.saved-nav';
  } else {
    main.innerHTML = home();
    activeNav = '[data-nav="home"]';
  }
  document.querySelector(activeNav)?.setAttribute('aria-current', 'page');
  document.title = title ? title + ' · Huyền Các' : 'Huyền Các · Tử vi phương Đông';
  if (route === 'danh-muc') {
    requestAnimationFrame(() => document.getElementById('danh-muc')?.scrollIntoView({block: 'start'}));
  } else {
    window.scrollTo(0, 0);
    if (isHome && route === 'noi-dung') main.focus();
  }
}
window.addEventListener('hashchange', render);
window.addEventListener('storage', event => {
  if (event.key !== storeKey && event.key !== null) return;
  saved = readSaved();
  showCount();
  if (location.hash === '#da-luu' || location.hash.startsWith('#bai-luu/')) render();
});
showCount();
render();
