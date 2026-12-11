const strokes = {
  down: '<path d="m6 9 6 6 6-6"/>',
  left: '<path d="m14 6-6 6 6 6"/>',
  right: '<path d="m9 6 6 6-6 6"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  'up-right': '<path d="M6 18 18 6M7 6h11v11"/>',
  bookmark: '<path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4z"/>',
  history: '<path d="M3.4 10a8.7 8.7 0 1 1 .8 7.2M3.2 4.7V10h5.3M12 7v5l3.4 2.1"/>',
  tarot: '<rect x="6.5" y="2.5" width="13" height="18.5" rx="2"/><path d="m13 7 1.15 3.3 3.35 1.2-3.35 1.2L13 16l-1.15-3.3-3.35-1.2 3.35-1.2zM5 5 2.8 6.1l2.7 14.5"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M7.5 3v4m9-4v4M3 10h18m-13 4h2m4 0h2"/>',
  star: '<path d="m12 2 2.25 7.75L22 12l-7.75 2.25L12 22l-2.25-7.75L2 12l7.75-2.25z"/>',
  grid: '<rect x="3.5" y="3.5" width="6" height="6" rx="1"/><rect x="14.5" y="3.5" width="6" height="6" rx="1"/><rect x="3.5" y="14.5" width="6" height="6" rx="1"/><rect x="14.5" y="14.5" width="6" height="6" rx="1"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  trash: '<path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
  moon: '<path d="M20.5 14.2A9 9 0 0 1 9.8 3.5a9 9 0 1 0 10.7 10.7z"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.4 8.6-2 4.8-4.8 2 2-4.8z"/>',
  heart: '<path d="M12 20s-9-5.6-9-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 5.4-9 11-9 11z"/>',
  layers: '<path d="m3 8 9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>'
};

export function icon(name, size = 18) {
  return '<svg aria-hidden="true" viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + (strokes[name] || '') + '</svg>';
}

const ray = '<path d="M30 3v4m0 46v4M3 30h4m46 0h4"/>';
const bagua = '<path d="m21 5 18 0 16 16v18L39 55H21L5 39V21z"/><path d="m22 9 16 0 13 13v16L38 51H22L9 38V22z" opacity=".6"/>' +
  Array.from({length:8}, (_, i) => '<g transform="rotate(' + i * 45 + ' 30 30)"><path d="M25.5 13h9m-9 3h3.1m2.8 0h3.1"/></g>').join('') +
  '<circle cx="30" cy="30" r="10.5"/><path fill="currentColor" stroke="none" d="M30 19.5a10.5 10.5 0 0 0 0 21c-6.8 0-6.9-10.5 0-10.5 6.9 0 7-10.5 0-10.5z"/><circle cx="30" cy="25" r="1.5" fill="var(--icon-paper)" stroke="none"/><circle cx="30" cy="35" r="1.5" fill="currentColor" stroke="none"/>';
const sunrise = '<circle cx="30" cy="29" r="10"/><circle cx="30" cy="29" r="7" stroke-dasharray="2 2" opacity=".6"/>' +
  Array.from({length:12}, (_, i) => '<path transform="rotate(' + (i * 24 - 125) + ' 30 29)" d="M30 8v6"/>').join('') +
  '<path d="M7 39h23m-17-4c2-6 9-6 12-2m9 6h18m-20 5h15M11 45h15m-8 5h19M5 35h5m33 0h8"/>';
const knot = '<g transform="rotate(-30 30 30)"><rect x="14" y="4" width="23" height="35" rx="11.5"/><rect x="18" y="8" width="15" height="27" rx="7.5"/><rect x="25" y="23" width="22" height="33" rx="11" fill="var(--icon-paper)"/><rect x="29" y="27" width="14" height="25" rx="7"/><path d="M33 21v6a7 7 0 0 1-6 8m10-13v5a12 12 0 0 1-10 12" fill="none"/></g><path d="m48 8 1.3 4 3.7 1.2-3.7 1.1-1.3 4-1.1-4-4-1.1 4-1.2zM8 42l1 3 3 1-3 .8-1 3.2-1-3.2-3-.8 3-1z"/>';
const dates = '<rect x="9" y="12" width="42" height="39" rx="4"/><path d="M9 23h42M15 48h31" opacity=".65"/><rect x="17" y="7" width="4" height="11" rx="2"/><rect x="39" y="7" width="4" height="11" rx="2"/><path d="M33 29a7 7 0 1 0 4.5 10.3A8.2 8.2 0 0 1 33 29z"/><path d="m41 27 .8 2.5 2.5.7-2.5.8-.8 2.4-.7-2.4-2.5-.8 2.5-.7z"/>';
const tarot = '<g transform="rotate(-9 25 31)"><rect x="9" y="10" width="28" height="40" rx="3"/></g><g transform="rotate(8 34 30)"><rect x="17" y="7" width="31" height="44" rx="3" fill="var(--icon-paper)"/><rect x="20" y="10" width="25" height="38" rx="1.8"/><path d="m32.5 17 2.6 9 7.4 3-7.4 2.7-2.6 9-2.5-9-7.4-2.7 7.4-3z"/><path d="M32.5 21v16m-6-8h12" opacity=".6"/><circle cx="23.5" cy="14" r=".7"/><circle cx="41.5" cy="44" r=".7"/></g>';
const motifs = {life:bagua, daily:sunrise, match:knot, calendar:dates, tarot};

export function motif(kind) {
  return '<svg class="motif" aria-hidden="true" viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + (motifs[kind] || ray) + '</svg>';
}
