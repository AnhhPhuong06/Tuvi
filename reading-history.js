export const HISTORY_PREFIX = 'huyen-cac.history.v1.';

// Keep each reading under its own key so independent lookups in two tabs coexist.
const sessionChanges = new Map();
const readingKinds = new Set(['life', 'daily', 'match', 'tarot']);
let latestTimestamp = 0;

function isRecord(value) {
  const reading = value?.reading;
  return readingKinds.has(value?.kind) &&
    typeof value.id === 'string' && value.id.startsWith(value.kind + '-') &&
    typeof value.title === 'string' && typeof value.subtitle === 'string' &&
    typeof reading?.title === 'string' && typeof reading.summary === 'string' &&
    Array.isArray(reading.sections) && reading.sections.every(section =>
      typeof section?.title === 'string' && typeof section.text === 'string') &&
    (reading.color === undefined || typeof reading.color === 'string') &&
    (reading.number === undefined || Number.isInteger(reading.number));
}

function historyKeys(storage) {
  const keys = [];
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i);
    if (key?.startsWith(HISTORY_PREFIX)) keys.push(key);
  }
  return keys;
}

function readEntry(storage, key) {
  try {
    const item = JSON.parse(storage.getItem(key));
    if (isRecord(item) && key === HISTORY_PREFIX + item.id &&
        Number.isSafeInteger(item.viewedAt) && Number.isFinite(new Date(item.viewedAt).getTime())) {
      return item;
    }
  } catch { /* Skip an unreadable entry without hiding the other readings. */ }
  return null;
}

export function listHistory() {
  const entries = new Map();
  try {
    const storage = globalThis.localStorage;
    for (const key of historyKeys(storage)) {
      const item = readEntry(storage, key);
      if (item) entries.set(item.id, item);
    }
  } catch { /* Storage may be disabled. Session lookups are still available. */ }
  for (const [id, item] of sessionChanges) {
    if (item) entries.set(id, item);
    else entries.delete(id);
  }
  return [...entries.values()].sort((a, b) => b.viewedAt - a.viewedAt || a.id.localeCompare(b.id));
}

export function recordHistory(record) {
  if (!isRecord(record)) return;
  const { id, kind, title, subtitle, reading } = record;
  latestTimestamp = Math.max(Date.now(), latestTimestamp + 1);
  const item = { id, kind, title, subtitle, reading, viewedAt: latestTimestamp };
  try {
    globalThis.localStorage.setItem(HISTORY_PREFIX + id, JSON.stringify(item));
    sessionChanges.delete(id);
  } catch {
    sessionChanges.set(id, item);
  }
}

export function removeHistory(id) {
  try {
    globalThis.localStorage.removeItem(HISTORY_PREFIX + id);
    sessionChanges.delete(id);
  } catch {
    sessionChanges.set(id, null);
  }
}

export function clearHistory() {
  sessionChanges.clear();
  try {
    for (const key of historyKeys(globalThis.localStorage)) {
      removeHistory(key.slice(HISTORY_PREFIX.length));
    }
  } catch { /* Session-only history has already been cleared. */ }
}
