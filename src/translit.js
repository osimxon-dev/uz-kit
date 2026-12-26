const LETTERS = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'j', з: 'z', и: 'i', й: 'y',
  к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f',
  х: 'x', ч: 'ch', ш: 'sh', э: 'e', ю: 'yu', я: 'ya', ў: 'oʻ', қ: 'q', ғ: 'gʻ', ҳ: 'h',
};
const TO_LATIN = { ...LETTERS, ц: 's', щ: 'sh', ы: 'i', ъ: 'ʼ', ь: '' };
const TO_CYRILLIC = {
  ...Object.fromEntries(Object.entries(LETTERS).map(([cyr, lat]) => [lat, cyr])),
  e: 'е', ye: 'е', ts: 'ц',
};

// Harfma-harf qoida notoʻgʻri natija beradigan oʻzaklar (qoʻshimchalar bilan ham ishlaydi).
// shortcut: roʻyxat toʻliq emas, notoʻgʻri chiqqan soʻz topilganda shu yerga qoʻshiladi.
const STEMS = [
  ['sentabr', 'сентябр'], ['oktabr', 'октябр'],
  ['budjet', 'бюджет'], ['rayon', 'район'], ['mayor', 'майор'],
  ['obyekt', 'объект'], ['subyekt', 'субъект'], ['syezd', 'съезд'],
  ['pyesa', 'пьеса'], ['premyera', 'премьера'], ['kompyuter', 'компьютер'],
  ['intervyu', 'интервью'], ['albom', 'альбом'], ['film', 'фильм'],
  ['aksiya', 'акция'], ['reaksiya', 'реакция'], ['fraksiya', 'фракция'],
  ['tranzaksiya', 'транзакция'], ['redaksiya', 'редакция'], ['leksiya', 'лекция'],
  ['seksiya', 'секция'], ['funksiya', 'функция'], ['konstruksiya', 'конструкция'],
  ['instruksiya', 'инструкция'], ['konferensiya', 'конференция'],
  ['stansiya', 'станция'], ['kvitansiya', 'квитанция'],
  ['fransiya', 'франция'], ['fransuz', 'француз'],
  ['sement', 'цемент'], ['sentner', 'центнер'], ['sex', 'цех'], ['konsert', 'концерт'],
  ['protsent', 'процент'], ['protsess', 'процесс'], ['protsedura', 'процедура'],
  ['litsey', 'лицей'], ['litsenziya', 'лицензия'], ['ofitser', 'офицер'],
  ['moʻjiza', 'мўъжиза'], ['moʻtabar', 'мўътабар'], ['moʻtadil', 'мўътадил'],
];
const STEM_TO_LATIN = Object.fromEntries(STEMS.map(([lat, cyr]) => [cyr, lat]));
const STEM_TO_CYRILLIC = Object.fromEntries(STEMS);

const APOS = "['ʻʼ‘’`´]";
const stemPattern = (stems) => `(?<!\\p{L})(?:${Object.keys(stems).join('|')})`;

const CYRILLIC_RE = new RegExp(`${stemPattern(STEM_TO_LATIN)}|[а-яёўқғҳ]`, 'giu');
const LATIN_RE = new RegExp(
  [
    stemPattern(STEM_TO_CYRILLIC).replaceAll('ʻ', APOS),
    `[og]${APOS}`,
    `yo(?!${APOS})`, 'y[eua]', 'sh', 'ch', 'ts(?=iya|ion)',
    // Soʻz chetidagi oddiy apostrof qoʻshtirnoq boʻlishi mumkin, faqat ʼ aniq tutuq belgisi.
    `(?<=\\p{L})(?:${APOS}(?=\\p{L})|ʼ)`,
    '[a-z]',
  ].join('|'),
  'giu',
);
const SOFT_MONTHS_RE =
  /(?<!\p{L})(?:январ|феврал|апрел|июн|июл|сентябр|октябр|ноябр|декабр)(?!\p{L})/giu;

const isUpper = (char) => char !== undefined && char !== char.toLowerCase();
const isLetter = (char) => char !== undefined && /\p{L}/u.test(char);

/** `out`ni manbadagi `match`ning katta-kichikligiga moslaydi: Шаҳар → Shahar, ШАҲАР → SHAHAR. */
function matchCase(out, match, prev, next) {
  if (!isUpper(match[0])) return out;
  const allCaps =
    match.length > 1 ? match === match.toUpperCase() : isUpper(isLetter(next) ? next : prev);
  return allCaps ? out.toUpperCase() : out.charAt(0).toUpperCase() + out.slice(1);
}

/**
 * Kirill yozuvidagi oʻzbekcha matnni amaldagi (1995) lotin alifbosiga oʻgiradi.
 * @param {string} text
 * @returns {string}
 */
export function toLatin(text) {
  const src = text.normalize('NFC');
  return src.replace(CYRILLIC_RE, (match, offset) => {
    const char = match.toLowerCase();
    const prev = src[offset - 1];
    const next = src[offset + match.length];
    const before = prev?.toLowerCase() ?? '';
    const afterVowel = /[аеёиоуўыэюя]/.test(before);

    let out = STEM_TO_LATIN[char] ?? TO_LATIN[char];
    if (char === 'е' && (afterVowel || !isLetter(prev) || /[ъь]/.test(before))) out = 'ye';
    else if (char === 'ц' && afterVowel) out = 'ts';
    else if (char === 'ҳ' && before === 'с') out = 'ʼh'; // Исҳоқ → Isʼhoq, "sh" boʻlib qolmasin
    else if (char === 'ъ' && (before === 'ў' || (!afterVowel && /[еёюя]/i.test(next)))) out = '';
    return matchCase(out, match, prev, next);
  });
}

/**
 * Lotin yozuvidagi oʻzbekcha matnni kirillga oʻgiradi. `'`, `ʻ`, `ʼ`, `‘`, `’` bir xil qabul qilinadi.
 * @param {string} text
 * @returns {string}
 */
export function toCyrillic(text) {
  return text
    .replace(LATIN_RE, (match, offset) => {
      const key = match.toLowerCase().replace(new RegExp(APOS), 'ʻ');
      const prev = text[offset - 1];
      const next = text[offset + match.length];

      if (key === 'ʻ') {
        if (/s/i.test(prev) && /h/i.test(next)) return '';
        return isUpper(prev) && (isUpper(next) || !isLetter(next)) ? 'Ъ' : 'ъ';
      }
      let out = STEM_TO_CYRILLIC[key] ?? TO_CYRILLIC[key] ?? match;
      if (key === 'e' && (!isLetter(prev) || /[aeiou]/i.test(prev))) out = 'э';
      return matchCase(out, match, prev, next);
    })
    .replace(SOFT_MONTHS_RE, (month) => month + (month === month.toUpperCase() ? 'Ь' : 'ь'));
}

const NEW_LETTERS = { ö: 'oʻ', ğ: 'gʻ', ş: 'sh', ç: 'ch' };
const OLD_TO_NEW = Object.fromEntries(Object.entries(NEW_LETTERS).map(([n, old]) => [old, n]));
const OLD_LETTER_RE = new RegExp(`[og]${APOS}|sh|ch`, 'giu');

/**
 * Amaldagi lotin yozuvini 2027-yil 22-apreldan kuchga kiradigan alifboga oʻgiradi (Ö Ğ Ş Ç).
 * @param {string} text
 * @returns {string}
 */
export function toNewLatin(text) {
  return text.replace(OLD_LETTER_RE, (match) => {
    const out = OLD_TO_NEW[match.toLowerCase().replace(new RegExp(APOS), 'ʻ')];
    return isUpper(match[0]) ? out.toUpperCase() : out;
  });
}

/**
 * Yangi alifbodagi matnni (Ö Ğ Ş Ç) amaldagi lotin yozuviga qaytaradi.
 * @param {string} text
 * @returns {string}
 */
export function toOldLatin(text) {
  const src = text.normalize('NFC');
  return src.replace(/[öğşç]/giu, (match, offset) =>
    matchCase(NEW_LETTERS[match.toLowerCase()], match, src[offset - 1], src[offset + 1]),
  );
}
