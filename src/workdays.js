const DAY_MS = 24 * 60 * 60 * 1000;
const FIXED_HOLIDAYS = ['01-01', '03-08', '03-21', '05-09', '09-01', '10-01', '12-08'];

// Har yili Prezident farmoni chiqqach yangilanadi.
const YEARS = {
  // https://president.uz/oz/lists/view/8832 (24.12.2025)
  2026: {
    hayit: ['03-20', '05-27'],
    extra: ['01-02', '05-28', '05-29', '08-31'],
    extraSixDay: ['01-03', '05-30', '12-31'],
    movedFiveDay: { '12-12': '12-31' }, // shanba ish kuni, oʻrniga 31-dekabr dam
  },
  // shortcut: farmon hali chiqmagan, hayit sanalari taxminiy; farmon eʼlon qilingach toʻldiriladi.
  2027: { hayit: ['03-09', '05-16'], extra: [], extraSixDay: [], movedFiveDay: {} },
};

const toIso = (ms) => new Date(ms).toISOString().slice(0, 10);

function parseDate(date) {
  const ms = /^\d{4}-\d{2}-\d{2}$/.test(date) ? Date.parse(date) : NaN;
  if (Number.isNaN(ms) || toIso(ms) !== date) {
    throw new TypeError(`Sana 'YYYY-MM-DD' koʻrinishida boʻlishi kerak, berilgani: ${String(date)}`);
  }
  return ms;
}

/** Berilgan yil uchun "bu kun dam olish kunimi?" degan funksiyani quradi. */
function dayOffChecker(year, sixDayWeek) {
  const rules = YEARS[year];
  if (!rules) {
    throw new RangeError(`${year}-yil taqvimi yoʻq, borlari: ${Object.keys(YEARS).join(', ')}`);
  }
  const withYear = (days) => days.map((day) => `${year}-${day}`);
  const moved = sixDayWeek ? {} : rules.movedFiveDay;
  const holidays = withYear([...FIXED_HOLIDAYS, ...rules.hayit]).sort();
  const workingWeekends = new Set(withYear(Object.keys(moved)));
  const off = new Set([
    ...holidays,
    ...withYear([...rules.extra, ...(sixDayWeek ? rules.extraSixDay : []), ...Object.values(moved)]),
  ]);

  const isWeekend = (date) => {
    const weekday = new Date(date).getUTCDay();
    return weekday === 0 || (weekday === 6 && !sixDayWeek);
  };
  const isOff = (date) => off.has(date) || (isWeekend(date) && !workingWeekends.has(date));

  // Mehnat kodeksi, 208-modda: bayram dam olish kuniga tushsa, dam keyingi ish kuniga koʻchadi.
  for (const holiday of holidays.filter(isWeekend)) {
    let date = holiday;
    while (isOff(date)) date = toIso(Date.parse(date) + DAY_MS);
    off.add(date);
  }
  return isOff;
}

/**
 * Berilgan sana Oʻzbekistonda ish kunimi. 2027-yil maʼlumoti dastlabki: README'ga qarang.
 * @param {string} date `YYYY-MM-DD`
 * @param {{ sixDayWeek?: boolean }} [options] standart: besh kunlik ish haftasi
 * @returns {boolean}
 * @throws {TypeError} sana notoʻgʻri boʻlsa
 * @throws {RangeError} shu yil taqvimi kutubxonada boʻlmasa
 */
export function isWorkday(date, { sixDayWeek = false } = {}) {
  parseDate(date);
  return !dayOffChecker(date.slice(0, 4), sixDayWeek)(date);
}

/**
 * Sanadan keyingi `count`-ish kunini topadi, boshlangʻich kun sanalmaydi. Manfiy son orqaga sanaydi.
 * @param {string} date `YYYY-MM-DD`
 * @param {number} count butun son
 * @param {{ sixDayWeek?: boolean }} [options]
 * @returns {string} `YYYY-MM-DD`
 */
export function addWorkdays(date, count, options) {
  let ms = parseDate(date);
  if (!Number.isSafeInteger(count)) {
    throw new TypeError(`Kunlar soni butun son boʻlishi kerak, berilgani: ${String(count)}`);
  }
  for (let left = Math.abs(count); left > 0; ) {
    ms += Math.sign(count) * DAY_MS;
    if (isWorkday(toIso(ms), options)) left -= 1;
  }
  return toIso(ms);
}
