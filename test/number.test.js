import assert from 'node:assert/strict';
import { test } from 'node:test';
import { numberToWords, toCyrillic } from '../src/index.js';

const CASES = [
  [0, 'nol'],
  [-0, 'nol'],
  [7, 'yetti'],
  [10, 'oʻn'],
  [45, 'qirq besh'],
  [100, 'bir yuz'],
  [999, 'toʻqqiz yuz toʻqson toʻqqiz'],
  [1000, 'bir ming'],
  [1001, 'bir ming bir'],
  [1_000_001, 'bir million bir'],
  [1_250_000, 'bir million ikki yuz ellik ming'],
  [-15, 'minus oʻn besh'],
  [2_000_000_000_000, 'ikki trillion'],
  [10n ** 17n, 'bir yuz kvadrillion'],
];

for (const [value, words] of CASES) {
  test(`${value} → ${words}`, () => assert.equal(numberToWords(value), words));
}

test('kirillcha natija toCyrillic orqali olinadi', () => {
  assert.equal(toCyrillic(numberToWords(1934)), 'бир минг тўққиз юз ўттиз тўрт');
});

test('jimgina yaxlitlamaydi: notoʻgʻri qiymatda xato beradi', () => {
  for (const bad of [1.5, NaN, Infinity, 2 ** 53, '12', null, undefined]) {
    assert.throws(() => numberToWords(bad), TypeError);
  }
  assert.throws(() => numberToWords(10n ** 18n), RangeError);
});
