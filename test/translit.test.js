import assert from 'node:assert/strict';
import { test } from 'node:test';
import { toCyrillic, toLatin } from '../src/index.js';

// Ikkala yoʻnalishda ham bir xil ishlashi kerak boʻlgan juftliklar.
const PAIRS = [
  ['Oʻzbekiston Respublikasi', 'Ўзбекистон Республикаси'],
  ['Toshkent shahri, Yunusobod tumani', 'Тошкент шаҳри, Юнусобод тумани'],
  ['yoʻl', 'йўл'],
  ['yoz, yulduz, yaxshi, yer', 'ёз, юлдуз, яхши, ер'],
  ['gʻoya, togʻ, choʻl', 'ғоя, тоғ, чўл'],
  ['ertaga keladi', 'эртага келади'],
  ['poeziya, aeroport, duet', 'поэзия, аэропорт, дуэт'],
  ['Yevropa, poyezd', 'Европа, поезд'],
  ['maʼno, sanʼat, meʼyor', 'маъно, санъат, меъёр'],
  ['Isʼhoq', 'Исҳоқ'],
  ['moʻjiza', 'мўъжиза'],
  ['obyektlar, kompyuterda', 'объектлар, компьютерда'],
  ['konstitutsiya, aksiyador, protsentga', 'конституция, акциядор, процентга'],
  ['rayon', 'район'],
  ['1-sentabr, sentabrdan, 5-iyul', '1-сентябрь, сентябрдан, 5-июль'],
  ['ketsa, aytsin', 'кетса, айтсин'],
  ['Shahar SHAHAR AQSH MAʼNO OʻZBEK', 'Шаҳар ШАҲАР АҚШ МАЪНО ЎЗБЕК'],
  ['SENTABR Fransiya', 'СЕНТЯБРЬ Франция'],
  ['Sh. Yoqubov 2026 — 100%', 'Ш. Ёқубов 2026 — 100%'],
  ['', ''],
];

for (const [latin, cyrillic] of PAIRS) {
  test(`${latin || '(boʻsh)'} ↔ ${cyrillic}`, () => {
    assert.equal(toCyrillic(latin), cyrillic);
    assert.equal(toLatin(cyrillic), latin);
  });
}

test('apostrofning hamma turi qabul qilinadi', () => {
  for (const a of ["'", 'ʻ', 'ʼ', '‘', '’', '`', '´']) {
    assert.equal(toCyrillic(`o${a}g${a}il ma${a}no Is${a}hoq mo${a}jiza`), 'ўғил маъно Исҳоқ мўъжиза');
  }
});

test('soʻz atrofidagi qoʻshtirnoq tutuq belgisi emas', () => {
  assert.equal(toCyrillic("'salom' ‘kitob’"), "'салом' ‘китоб’");
});

test('faqat kirilldan lotinga: ц va щ, NFD matn', () => {
  assert.equal(toLatin('цирк, Щукин'), 'sirk, Shukin');
  assert.equal(toLatin('йўл'.normalize('NFD')), 'yoʻl');
});
