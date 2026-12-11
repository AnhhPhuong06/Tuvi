// Vietnamese civil dates use UTC+7. New moons and solar longitude follow
// Jean Meeus, Astronomical Algorithms (chapters 25 and 49).
const vietnamOffset = 7 / 24;
const synodicMonth = 29.530588853;
const moonEpoch = 2451550.09765;
const stems = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
const branches = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
const animals = ["Chuột", "Trâu", "Hổ", "Mèo", "Rồng", "Rắn", "Ngựa", "Dê", "Khỉ", "Gà", "Chó", "Lợn"];

function degreesSin(angle) {
  return Math.sin(angle * Math.PI / 180);
}

function modulo(value, divisor) {
  return ((value % divisor) + divisor) % divisor;
}

function julianDay(day, month, year) {
  const date = new Date(0);
  date.setUTCFullYear(year, month - 1, day);
  if (!Number.isInteger(year) || date.getUTCFullYear() !== year ||
      date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
    throw new RangeError("Ngày dương lịch không hợp lệ.");
  }
  return Math.round(date.getTime() / 86400000) + 2440588;
}

// Approximate TT − UT in seconds for the modern civil calendar.
function deltaT(year) {
  if (year < 1941) {
    const t = year - 1920;
    return 21.2 + 0.84493 * t - 0.0761 * t ** 2 + 0.0020936 * t ** 3;
  }
  if (year < 1961) {
    const t = year - 1950;
    return 29.07 + 0.407 * t - t * t / 233 + t ** 3 / 2547;
  }
  if (year < 1986) {
    const t = year - 1975;
    return 45.45 + 1.067 * t - t * t / 260 - t ** 3 / 718;
  }
  if (year < 2005) {
    const t = year - 2000;
    return 63.86 + 0.3345 * t - 0.060374 * t ** 2 + 0.0017275 * t ** 3
      + 0.000651814 * t ** 4 + 0.00002373599 * t ** 5;
  }
  if (year < 2050) {
    const t = year - 2000;
    return 62.92 + 0.32217 * t + 0.005589 * t * t;
  }
  const t = (year - 1820) / 100;
  return -20 + 32 * t * t - 0.5628 * Math.max(0, 2150 - year);
}

function newMoonDay(k) {
  const t = k / 1236.85;
  const e = 1 - 0.002516 * t - 0.0000074 * t * t;
  const m = 2.5534 + 29.10535670 * k - 0.0000014 * t * t;
  const p = 201.5643 + 385.81693528 * k + 0.0107582 * t * t + 0.00001238 * t ** 3;
  const f = 160.7108 + 390.67050284 * k - 0.0016118 * t * t - 0.00000227 * t ** 3;
  const node = 124.7746 - 1.56375588 * k + 0.0020672 * t * t;
  const sin = degreesSin;
  const correction = -0.40720 * sin(p) + 0.17241 * e * sin(m) + 0.01608 * sin(2 * p)
    + 0.01039 * sin(2 * f) + 0.00739 * e * sin(p - m) - 0.00514 * e * sin(p + m)
    + 0.00208 * e * e * sin(2 * m) - 0.00111 * sin(p - 2 * f) - 0.00057 * sin(p + 2 * f)
    + 0.00056 * e * sin(2 * p + m) - 0.00042 * sin(3 * p) + 0.00042 * e * sin(m + 2 * f)
    + 0.00038 * e * sin(m - 2 * f) - 0.00024 * e * sin(2 * p - m) - 0.00017 * sin(node)
    - 0.00007 * sin(p + 2 * m) + 0.00004 * sin(2 * p - 2 * f) + 0.00004 * sin(3 * m)
    + 0.00003 * sin(p + m - 2 * f) + 0.00003 * sin(2 * p + 2 * f) - 0.00003 * sin(p + m + 2 * f)
    + 0.00003 * sin(p - m + 2 * f) - 0.00002 * sin(p - m - 2 * f) - 0.00002 * sin(3 * p + m)
    + 0.00002 * sin(4 * p);
  const planetary = 0.000325 * sin(299.77 + 0.107408 * k - 0.009173 * t * t)
    + 0.000165 * sin(251.88 + 0.016321 * k) + 0.000164 * sin(251.83 + 26.651886 * k)
    + 0.000126 * sin(349.42 + 36.412478 * k) + 0.000110 * sin(84.66 + 18.206239 * k)
    + 0.000062 * sin(141.74 + 53.303771 * k) + 0.000060 * sin(207.14 + 2.453732 * k)
    + 0.000056 * sin(154.84 + 7.306860 * k) + 0.000047 * sin(34.52 + 27.261239 * k)
    + 0.000042 * sin(207.19 + 0.121824 * k) + 0.000040 * sin(291.34 + 1.844379 * k)
    + 0.000037 * sin(161.72 + 24.198154 * k) + 0.000035 * sin(239.56 + 25.513099 * k)
    + 0.000023 * sin(331.55 + 3.592518 * k);
  const dynamicalDay = moonEpoch + synodicMonth * k + 0.0001337 * t * t
    - 0.000000150 * t ** 3 + 0.00000000073 * t ** 4 + correction + planetary;
  return Math.floor(dynamicalDay - deltaT(2000 + k / 12.3685) / 86400 + 0.5 + vietnamOffset);
}

function lunationAt(dayNumber) {
  let k = Math.floor((dayNumber - moonEpoch) / synodicMonth);
  while (newMoonDay(k) > dayNumber) k--;
  while (newMoonDay(k + 1) <= dayNumber) k++;
  return k;
}

function solarSectorAtMidnight(dayNumber) {
  const t = (dayNumber - 0.5 - vietnamOffset - 2451545) / 36525;
  const m = 357.52911 + 35999.05029 * t - 0.0001537 * t * t;
  const center = (1.914602 - 0.004817 * t - 0.000014 * t * t) * degreesSin(m)
    + (0.019993 - 0.000101 * t) * degreesSin(2 * m) + 0.000289 * degreesSin(3 * m);
  const apparent = 280.46646 + 36000.76983 * t + 0.0003032 * t * t + center
    - 0.00569 - 0.00478 * degreesSin(125.04 - 1934.136 * t);
  return Math.floor(modulo(apparent, 360) / 30);
}

function winterMonth(year) {
  const k = lunationAt(julianDay(31, 12, year));
  return solarSectorAtMidnight(newMoonDay(k)) >= 9 ? k - 1 : k;
}

export function solarToLunar(day, month, year) {
  const dayNumber = julianDay(day, month, year);
  const current = lunationAt(dayNumber);
  let winterYear = year;
  if (current < winterMonth(year)) winterYear--;
  const first = winterMonth(winterYear);
  const next = winterMonth(winterYear + 1);
  let number = 11 + current - first;
  let leap = false;
  if (next - first === 13) {
    for (let k = first + 1; k <= current; k++) {
      if (solarSectorAtMidnight(newMoonDay(k)) === solarSectorAtMidnight(newMoonDay(k + 1))) {
        number--;
        leap = k === current;
        break;
      }
    }
  }
  return {
    day: dayNumber - newMoonDay(current) + 1,
    month: (number - 1) % 12 + 1,
    year: winterYear + Math.floor((number - 1) / 12),
    leap
  };
}

function canChi(stem, branch) {
  return stems[modulo(stem, 10)] + " " + branches[modulo(branch, 12)];
}

export function canChiYear(year) {
  return canChi(year - 4, year - 4);
}

export function canChiMonth(lunarMonth, lunarYear) {
  return canChi(lunarYear * 12 + lunarMonth + 3, lunarMonth + 1);
}

export function canChiDay(day, month, year) {
  const jd = julianDay(day, month, year);
  return canChi(jd + 9, jd + 1);
}

export function zodiacAnimal(lunarYear) {
  return animals[modulo(lunarYear - 4, 12)];
}

export function vietnamToday(instant = new Date()) {
  const date = new Date(instant.getTime() + 7 * 3600000);
  return {day: date.getUTCDate(), month: date.getUTCMonth() + 1, year: date.getUTCFullYear()};
}

export function dateKey({day, month, year}) {
  return [String(year).padStart(4, "0"), String(month).padStart(2, "0"), String(day).padStart(2, "0")].join("-");
}
