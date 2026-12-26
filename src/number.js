const ONES = ['', 'bir', 'ikki', 'uch', 'toʻrt', 'besh', 'olti', 'yetti', 'sakkiz', 'toʻqqiz'];
const TENS = [
  '', 'oʻn', 'yigirma', 'oʻttiz', 'qirq', 'ellik', 'oltmish', 'yetmish', 'sakson', 'toʻqson',
];
const SCALES = ['', 'ming', 'million', 'milliard', 'trillion', 'kvadrillion'];

/**
 * Butun sonni oʻzbekcha soʻz bilan yozadi: 1250000 → "bir million ikki yuz ellik ming".
 * Hujjatlarda bir xil oʻqilishi uchun 100 va 1000 doim "bir yuz", "bir ming" boʻladi.
 * @param {number | bigint} value
 * @returns {string}
 * @throws {TypeError} butun son boʻlmasa yoki `number` aniqligidan oshsa (unda BigInt bering)
 * @throws {RangeError} 10^18 va undan katta boʻlsa
 */
export function numberToWords(value) {
  if (typeof value !== 'bigint' && !Number.isSafeInteger(value)) {
    throw new TypeError(`Butun son yoki BigInt kerak, berilgani: ${String(value)}`);
  }
  const digits = String(value).replace('-', '');
  if (digits.length > SCALES.length * 3) {
    throw new RangeError('Son 10^18 dan kichik boʻlishi kerak');
  }
  if (digits === '0') return 'nol';

  const words = value < 0 ? ['minus'] : [];
  const groups = digits.padStart(SCALES.length * 3, '0').match(/\d{3}/g);
  groups.forEach((group, i) => {
    if (group === '000') return;
    const [hundreds, tens, ones] = group;
    if (hundreds !== '0') words.push(ONES[hundreds], 'yuz');
    words.push(TENS[tens], ONES[ones], SCALES[SCALES.length - 1 - i]);
  });
  return words.filter(Boolean).join(' ');
}
