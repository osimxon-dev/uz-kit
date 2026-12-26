/**
 * JSHSHIR (PINFL) toʻgʻri yozilganini tekshiradi: 14 raqam, tugʻilgan sana va nazorat raqami.
 * Bunday raqam haqiqatan berilganini bildirmaydi.
 * Qoida: https://lex.uz/ru/docs/444922
 * @param {string} value
 * @returns {boolean}
 */
export function isValidPinfl(value) {
  const match = /^([1-6])(\d{2})(\d{2})(\d{2})\d{7}$/.exec(value);
  if (!match) return false;
  const [digits, sexAndCentury, day, month, year] = match;

  const century = 18 + Math.floor((sexAndCentury - 1) / 2); // 1-2: 1800, 3-4: 1900, 5-6: 2000
  // 30-fevral kabi sana xato yoki boshqa kun boʻlib chiqadi.
  if (new Date(`${century}${year}-${month}-${day}`).getUTCDate() !== Number(day)) return false;

  const sum = [...digits.slice(0, 13)].reduce((acc, digit, i) => acc + digit * [7, 3, 1][i % 3], 0);
  return sum % 10 === Number(digits[13]);
}

/**
 * STIR (INN) koʻrinishini tekshiradi: 9 ta raqam. Nazorat raqami tekshirilmaydi,
 * chunki uning formulasi rasmiy hujjatda berilmagan: https://lex.uz/ru/docs/499477
 * @param {string} value
 * @returns {boolean}
 */
export function isValidStir(value) {
  return /^\d{9}$/.test(value);
}
