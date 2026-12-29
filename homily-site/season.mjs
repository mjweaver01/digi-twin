// The season of the church year for a date, worked out from the date alone.
const DAY = 864e5;
const utc = (y, m, d) => Date.UTC(y, m - 1, d);

export function easter(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const d = Math.floor(b / 4), e = b % 4, g = Math.floor((8 * b + 13) / 25);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 19 * l) / 433);
  const n = Math.floor((h + l - 7 * m + 90) / 25);
  return utc(y, n, (h + l - 7 * m + 33 * n + 19) % 32);
}

function advent(y) { // the fourth Sunday before Christmas
  const christmas = utc(y, 12, 25);
  const back = new Date(christmas).getUTCDay() || 7;
  return christmas - (back + 21) * DAY;
}

export function season(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const t = utc(y, m, d), e = easter(y);
  if (t < utc(y, 1, 6)) return 'christmas';
  if (t < e - 46 * DAY) return 'epiphany';
  if (t < e - 7 * DAY) return 'lent';
  if (t < e) return 'holyweek';
  if (t < e + 49 * DAY) return 'easter';
  if (t === e + 49 * DAY) return 'pentecost';
  if (t < advent(y)) return 'ordinary';
  if (t < utc(y, 12, 24)) return 'advent';
  return 'christmas';
}

export const names = {
  advent: 'Advent', christmas: 'Christmas', epiphany: 'Epiphany', lent: 'Lent',
  holyweek: 'Holy Week', easter: 'Easter', pentecost: 'Pentecost', ordinary: 'Ordinary Time',
};

// Glass for the window: deep, mid, pale.
export const glass = {
  advent: ['#2b3aa0', '#4a63d6', '#a9bbff'], christmas: ['#c07a08', '#efb02c', '#ffe59a'],
  epiphany: ['#0b6f75', '#1ba3a3', '#a5ece2'], lent: ['#56208a', '#8743c4', '#d6b0f7'],
  holyweek: ['#8f0f2b', '#d0213f', '#ff9a94'], easter: ['#4f9cc9', '#a6d8ee', '#f4fcff'],
  pentecost: ['#b83208', '#ee5a1c', '#ffc28a'], ordinary: ['#17683f', '#2f9a5b', '#b5e8a6'],
};
