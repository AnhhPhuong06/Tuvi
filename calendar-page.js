import {canChiDay, canChiMonth, canChiYear, dateKey, solarToLunar, vietnamToday} from "./calendar.js";
import {icon} from "./icons.js";
import "./calendar-page.css";

const weekdayNames = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
const shortWeekdays = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
const monthNames = ["Giêng", "Hai", "Ba", "Tư", "Năm", "Sáu", "Bảy", "Tám", "Chín", "Mười", "Mười Một", "Chạp"];

function partsOf(date) {
  return {day: date.getUTCDate(), month: date.getUTCMonth() + 1, year: date.getUTCFullYear()};
}

function atUTC({day, month, year}) {
  return new Date(Date.UTC(year, month - 1, day));
}

function addDays(value, offset) {
  return partsOf(atUTC({...value, day: value.day + offset}));
}

function addMonths({day, month, year}, offset) {
  const lastDay = new Date(Date.UTC(year, month + offset, 0)).getUTCDate();
  return partsOf(new Date(Date.UTC(year, month - 1 + offset, Math.min(day, lastDay))));
}

function dayFromKey(key) {
  const [year, month, day] = key.split("-").map(Number);
  return {year, month, day};
}

function padded(number) {
  return String(number).padStart(2, "0");
}

function explainLunarDate(solar, lunar, lunarYearName) {
  if (lunar.leap) {
    return `Năm ${lunarYearName} có hai tháng ${monthNames[lunar.month - 1]}. Chữ “nhuận” cho biết ngày bạn chọn thuộc tháng ${monthNames[lunar.month - 1]} thứ hai.`;
  }
  if (lunar.year < solar.year) {
    return `Năm dương lịch đã sang ${solar.year}. Vì ngày bạn chọn còn trước mùng một Tết ${canChiYear(solar.year)}, lịch âm vẫn tính là năm ${lunarYearName} (${lunar.year}).`;
  }
  if (lunar.month === 1 && lunar.day === 1) {
    return `Đây là mùng một Tết. Từ hôm này, lịch âm chuyển từ năm ${canChiYear(lunar.year - 1)} sang năm ${lunarYearName}.`;
  }
  if (lunar.day === 1) return "Mùng một là ngày bắt đầu tháng âm lịch mới.";
  if (lunar.day === 15) return "Ngày thứ 15 của tháng âm lịch còn được gọi là ngày rằm.";
  const first = addDays(solar, 1 - lunar.day);
  return `Mùng một tháng ${monthNames[lunar.month - 1]} rơi vào ${padded(first.day)}/${padded(first.month)}/${first.year} dương lịch. Tính ngày ấy là ngày đầu tháng, đến ngày bạn chọn là ngày thứ ${lunar.day}.`;
}

export function mountCalendar(container) {
  const today = vietnamToday();
  const todayKey = dateKey(today);
  let selected = today;
  const calendar = document.createElement("div");
  calendar.className = "hc-calendar";
  calendar.innerHTML = `
    <section class="hc-month" aria-labelledby="hc-month-title">
      <div class="hc-month-bar">
        <h2 id="hc-month-title" aria-live="polite"></h2>
        <div class="hc-month-actions">
          <button class="hc-nav-month" type="button" aria-label="Tháng trước" data-step="-1">${icon("left", 17)}</button>
          <button class="hc-today" type="button" data-today>Hôm nay</button>
          <button class="hc-nav-month" type="button" aria-label="Tháng sau" data-step="1">${icon("right", 17)}</button>
        </div>
      </div>
      <div class="hc-weekdays" aria-hidden="true">${shortWeekdays.map(day => `<span>${day}</span>`).join("")}</div>
      <div class="hc-month-grid" role="group" aria-labelledby="hc-month-title"></div>
      <div class="hc-month-foot">
        <div class="hc-legend"><span>Dương lịch</span><span>Âm lịch</span></div>
        <label class="hc-date-jump"><span>Chọn ngày</span><input type="date" min="1900-01-01" max="2100-12-31"></label>
      </div>
    </section>
    <section class="hc-day-panel" aria-label="Chi tiết ngày đã chọn" aria-live="polite"></section>
    <section class="hc-explanation" aria-labelledby="hc-explanation-title"></section>`;
  container.replaceChildren(calendar);
  const title = calendar.querySelector("#hc-month-title");
  const grid = calendar.querySelector(".hc-month-grid");
  const detail = calendar.querySelector(".hc-day-panel");
  const explanation = calendar.querySelector(".hc-explanation");
  const dateInput = calendar.querySelector("input");

  function render() {
    const key = dateKey(selected);
    const weekday = atUTC(selected).getUTCDay();
    const first = {...selected, day: 1};
    const offset = (atUTC(first).getUTCDay() + 6) % 7;
    const lastDay = new Date(Date.UTC(selected.year, selected.month, 0)).getUTCDate();
    const gridSize = Math.ceil((offset + lastDay) / 7) * 7;
    const lunar = solarToLunar(selected.day, selected.month, selected.year);
    const monthName = monthNames[lunar.month - 1] + (lunar.leap ? " nhuận" : "");
    const solarLabel = `${padded(selected.day)}/${padded(selected.month)}/${selected.year}`;
    const lunarLabel = `${lunar.day <= 10 ? "mùng" : "ngày"} ${lunar.day} tháng ${monthName}`;
    const dayName = canChiDay(selected.day, selected.month, selected.year);
    const monthCanChi = canChiMonth(lunar.month, lunar.year);
    const yearName = canChiYear(lunar.year);
    const [dayStem, dayBranch] = dayName.split(" ");
    title.textContent = `Tháng ${selected.month}, ${selected.year}`;
    dateInput.value = key;
    calendar.querySelector('[data-step="-1"]').disabled = selected.year === 1900 && selected.month === 1;
    calendar.querySelector('[data-step="1"]').disabled = selected.year === 2100 && selected.month === 12;
    grid.innerHTML = Array.from({length: gridSize}, (_, index) => {
      const date = addDays(first, index - offset);
      const cellKey = dateKey(date);
      const cellLunar = solarToLunar(date.day, date.month, date.year);
      const lunarText = cellLunar.day === 1 ? `1/${cellLunar.month}` : cellLunar.day;
      const isSelected = cellKey === key;
      const isToday = cellKey === todayKey;
      const title = `Ngày ${date.day} tháng ${date.month} năm ${date.year}, âm lịch ${cellLunar.day} tháng ${cellLunar.month}${cellLunar.leap ? " nhuận" : ""}`;
      return `<button type="button" class="hc-cell${selected.month !== date.month ? " hc-outside" : ""}${index % 7 === 6 ? " hc-sunday" : ""}" data-date="${cellKey}"
        aria-label="${title}" aria-pressed="${isSelected}"${isToday ? ' aria-current="date"' : ""} tabindex="${isSelected ? 0 : -1}"${date.year < 1900 || date.year > 2100 ? " disabled" : ""}>
        <span class="hc-solar">${date.day}</span>
        <span class="hc-lunar">${lunarText}</span>
      </button>`;
    }).join("");
    detail.innerHTML = `
      <div class="hc-almanac">
        <span class="hc-almanac-label">${icon("moon", 16)} Âm lịch</span>
        <div class="hc-almanac-day">${padded(lunar.day)}</div>
        <div class="hc-almanac-month">Tháng ${monthName}</div>
        <div class="hc-almanac-year">Năm ${yearName}</div>
      </div>
      <div class="hc-day-details">
        <div class="hc-solar-detail">${icon("sun", 19)}<span>${weekdayNames[weekday]}, ${solarLabel}</span></div>
        <dl>
          <div><dt>Can Chi ngày</dt><dd>${dayName}</dd></div>
          <div><dt>Can Chi tháng</dt><dd>${monthCanChi}</dd></div>
          <div><dt>Can Chi năm</dt><dd>${yearName}</dd></div>
        </dl>
      </div>`;
    explanation.innerHTML = `
      <h2 id="hc-explanation-title">Ngày ${solarLabel} trên lịch âm</h2>
      <p>Ngày dương lịch bạn chọn ứng với <strong>${lunarLabel} năm ${yearName}</strong> theo lịch Việt Nam. ${explainLunarDate(selected, lunar, yearName)}</p>
      <h3>Tên ngày ${dayName} có nghĩa gì?</h3>
      <p><strong>${dayStem}</strong> là thiên can, phần đầu của tên ngày. <strong>${dayBranch}</strong> là địa chi, phần sau. Hai phần ghép thành “${dayName}”, một tên trong vòng 60 ngày. Tháng và năm cũng có tên riêng, nên trên lịch bạn thấy tháng ${monthCanChi} và năm ${yearName}.</p>
      <h3>Ví dụ khi ghi lịch gia đình</h3>
      <p>Nếu gia đình hẹn gặp vào ${lunarLabel} năm ${yearName}, bạn có thể ghi <strong>${solarLabel}</strong> vào điện thoại. ${lunar.leap ? `Khi ghi lời hẹn bằng ngày âm, nhớ giữ chữ “nhuận” để người đọc chọn đúng lần thứ hai của tháng ${monthNames[lunar.month - 1]}.` : "Khi muốn giữ đúng dịp âm lịch vào năm sau, hãy tra lại ngày dương tương ứng của năm đó."}</p>`;
  }

  function select(date, focusCell = false) {
    if (date.year < 1900 || date.year > 2100) return;
    selected = date;
    render();
    if (focusCell) grid.querySelector('[aria-pressed="true"]').focus({preventScroll: true});
  }

  calendar.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.hasAttribute("data-date")) select(dayFromKey(button.dataset.date), true);
    if (button.hasAttribute("data-step")) select(addMonths(selected, Number(button.dataset.step)));
    if (button.hasAttribute("data-today")) select(vietnamToday());
  });
  grid.addEventListener("keydown", event => {
    const offsets = {ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7};
    if (!(event.key in offsets) || !event.target.matches("[data-date]")) return;
    event.preventDefault();
    select(addDays(selected, offsets[event.key]), true);
  });
  dateInput.addEventListener("change", () => {
    if (dateInput.value && dateInput.validity.valid) select(dayFromKey(dateInput.value));
  });
  dateInput.addEventListener("blur", () => {
    dateInput.value = dateKey(selected);
  });
  render();
}
