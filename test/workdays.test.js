import assert from 'node:assert/strict';
import { test } from 'node:test';
import { addWorkdays, isWorkday } from '../src/index.js';

function countByMonth(year, options) {
  const months = Array(12).fill(0);
  for (let d = new Date(`${year}-01-01`); d.getUTCFullYear() === year; d.setUTCDate(d.getUTCDate() + 1)) {
    if (isWorkday(d.toISOString().slice(0, 10), options)) months[d.getUTCMonth()] += 1;
  }
  return months;
}
const sum = (numbers) => numbers.reduce((a, b) => a + b, 0);

// Manba: buxgalter.uz, 2026-yil uchun ishlab chiqarish taqvimi.
test('2026: har oydagi ish kunlari rasmiy taqvimga mos', () => {
  assert.deepEqual(countByMonth(2026), [20, 20, 19, 22, 17, 22, 23, 20, 21, 21, 21, 22]);
  assert.deepEqual(
    countByMonth(2026, { sixDayWeek: true }),
    [24, 24, 23, 26, 21, 26, 27, 25, 25, 26, 25, 25],
  );
});

// Manba: kun.uz, 24.12.2026 (qoʻshimcha dam olish kunlari tasdiqlanmagan holat).
test('2027: farmongacha boʻlgan yillik ish kunlari soni', () => {
  assert.equal(sum(countByMonth(2027)), 252);
  assert.equal(sum(countByMonth(2027, { sixDayWeek: true })), 304);
});

test('koʻchirilgan dam olish kunlari', () => {
  assert.equal(isWorkday('2026-03-09'), false); // 8-mart yakshanbaga tushgan
  assert.equal(isWorkday('2026-03-23'), false); // Navroʻz shanbaga tushgan
  assert.equal(isWorkday('2026-03-23', { sixDayWeek: true }), true);
  assert.equal(isWorkday('2026-12-12'), true);
  assert.equal(isWorkday('2026-12-31'), false);
});

test('addWorkdays', () => {
  assert.equal(addWorkdays('2026-12-26', 3), '2026-12-30');
  assert.equal(addWorkdays('2026-12-30', 1), '2027-01-04');
  assert.equal(addWorkdays('2027-01-04', -1), '2026-12-30');
  assert.equal(addWorkdays('2026-12-26', 0), '2026-12-26');
});

test('notoʻgʻri kirish xato beradi', () => {
  for (const bad of ['2026-02-30', '26.12.2026', '', undefined, new Date()]) {
    assert.throws(() => isWorkday(bad), TypeError);
  }
  assert.throws(() => isWorkday('2025-01-01'), RangeError);
  assert.throws(() => addWorkdays('2027-12-30', 10), RangeError);
  assert.throws(() => addWorkdays('2026-01-01', 1.5), TypeError);
});
