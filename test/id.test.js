import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isValidPinfl, isValidStir } from '../src/index.js';

// Vazirlar Mahkamasi qaroridagi rasmiy misollar: https://lex.uz/ru/docs/444922
const OFFICIAL = ['31210632040244', '40201402050015'];

test('rasmiy misollar toʻgʻri', () => {
  for (const pinfl of OFFICIAL) assert.equal(isValidPinfl(pinfl), true);
});

test('bitta raqamdagi har qanday xato topiladi', () => {
  for (const pinfl of OFFICIAL) {
    for (let i = 0; i < 14; i += 1) {
      for (let digit = 0; digit < 10; digit += 1) {
        if (String(digit) === pinfl[i]) continue;
        const wrong = pinfl.slice(0, i) + digit + pinfl.slice(i + 1);
        assert.equal(isValidPinfl(wrong), false, wrong);
      }
    }
  }
});

test('sana tekshiriladi', () => {
  // Nazorat raqami hammasida toʻgʻri, faqat sana farq qiladi.
  assert.equal(isValidPinfl('52902040000004'), true); // 29.02.2004, kabisa yili
  assert.equal(isValidPinfl('52902050000001'), false); // 29.02.2005 yoʻq
  assert.equal(isValidPinfl('50113040000000'), false); // 13-oy
});

test('notoʻgʻri koʻrinish', () => {
  for (const bad of ['', '3121063204024', '312106320402444', '3121063204024a', ' 31210632040244', null]) {
    assert.equal(isValidPinfl(bad), false);
  }
});

test('STIR faqat 9 ta raqam', () => {
  assert.equal(isValidStir('200000000'), true);
  for (const bad of ['', '20000000', '2000000000', '20000000a', null]) {
    assert.equal(isValidStir(bad), false);
  }
});
