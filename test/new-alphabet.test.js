import assert from 'node:assert/strict';
import { test } from 'node:test';
import { toCyrillic, toLatin, toNewLatin, toOldLatin } from '../src/index.js';

const PAIRS = [
  ['Oʻzbekiston, Toshkent shahri', 'Özbekiston, Toşkent şahri'],
  ['gʻoya, togʻ, choʻl', 'ğoya, toğ, çöl'],
  ['Shahar SHAHAR CHOʻL Choʻl', 'Şahar ŞAHAR ÇÖL Çöl'],
  ['maʼno, moʻjiza', 'maʼno, möjiza'],
  ['Isʼhoq', 'Isʼhoq'], // s va h alohida oʻqiladi
  ['', ''],
];

for (const [old, fresh] of PAIRS) {
  test(`${old || '(boʻsh)'} ↔ ${fresh}`, () => {
    assert.equal(toNewLatin(old), fresh);
    assert.equal(toOldLatin(fresh), old);
  });
}

test('apostrofning hamma turi qabul qilinadi', () => {
  for (const a of ["'", 'ʻ', 'ʼ', '‘', '’', '`', '´']) assert.equal(toNewLatin(`o${a}g${a}il`), 'öğil');
});

test('NFD matn va qayta oʻgirish', () => {
  assert.equal(toOldLatin('şöğ'.normalize('NFD')), 'shoʻgʻ');
  assert.equal(toNewLatin('Özbekiston'), 'Özbekiston');
});

test('kirill bilan birga ishlatish', () => {
  assert.equal(toNewLatin(toLatin('Ўзбекистон шаҳри')), 'Özbekiston şahri');
  assert.equal(toCyrillic(toOldLatin('Özbekiston şahri')), 'Ўзбекистон шаҳри');
});
