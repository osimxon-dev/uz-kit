# uzbek-kit

Oʻzbek dasturchilari uchun kichik funksiyalar toʻplami. Tashqi kutubxonalarsiz, Node.js 20+ va brauzerda ishlaydi.

## Oʻrnatish

```bash
npm install uzbek-kit
```

## Lotin ↔ kirill

```js
import { toCyrillic, toLatin } from 'uzbek-kit';

toCyrillic("Oʻzbekiston, Toshkent shahri"); // 'Ўзбекистон, Тошкент шаҳри'
toLatin('Меъёр, Исҳоқ, концерт');           // 'Meʼyor, Isʼhoq, konsert'
```

- Lotin natijasi amaldagi (1995) alifboda: `oʻ`, `gʻ`, `sh`, `ch`.
- Kirishda apostrofning har qanday turi qabul qilinadi: `'`, `ʻ`, `ʼ`, `‘`, `’`.
- Lotindan kirillga oʻgirishda `ь`, `ъ` va `ц` ni faqat harflardan tiklab boʻlmaydi. Koʻp uchraydigan soʻzlar uchun roʻyxat bor (`src/translit.js`, `STEMS`), qolganlari harfma-harf oʻgiriladi: `sirk` → `сирк`.
- Rim raqamlari, havolalar va xorijiy soʻzlar ajratilmaydi: `XXI` → `ХХИ`.

## Yangi alifbo (Ö Ğ Ş Ç)

```js
import { toCyrillic, toLatin, toNewLatin, toOldLatin } from 'uzbek-kit';

toNewLatin("O'zbekiston, Toshkent shahri"); // 'Özbekiston, Toşkent şahri'
toOldLatin('Özbekiston');                   // 'Oʻzbekiston'
toNewLatin(toLatin('Ўзбекистон'));          // 'Özbekiston'
toCyrillic(toOldLatin('Özbekiston'));       // 'Ўзбекистон'
```

- Yangi alifbo [2027-yil 22-aprelda kuchga kiradi](https://www.uzdaily.uz/en/uzbekistan-to-introduce-revised-latin-alphabet-in-april-2027/), shuning uchun `toLatin` hozircha amaldagi yozuvni beradi.
- `Isʼhoq` kabi soʻzlarda tutuq belgisi saqlanadi. Yangi imlo qoidalarida bu qanday yozilishi rasmiy manbada topilmadi.

## Sonni soʻz bilan yozish

```js
import { numberToWords, toCyrillic } from 'uzbek-kit';

`${numberToWords(1250000)} soʻm`; // 'bir million ikki yuz ellik ming soʻm'
toCyrillic(numberToWords(45));    // 'қирқ беш'
```

- Hujjatlarda bir xil oʻqilishi uchun 100 va 1000 doim `bir yuz`, `bir ming` deb yoziladi.
- Faqat butun son qabul qilinadi. Kasr yoki aniqligi yoʻqolgan son yaxlitlanmaydi, `TypeError` beradi. 2^53 va undan katta sonlar uchun `BigInt` bering (10^18 dan kichik).

## Ish kunlari

```js
import { addWorkdays, isWorkday } from 'uzbek-kit';

isWorkday('2026-12-31');                       // false
isWorkday('2026-03-23', { sixDayWeek: true }); // true, besh kunlik haftada false
addWorkdays('2026-12-26', 3);                  // '2026-12-30'
```

- Standart holat besh kunlik ish haftasi, olti kunlik uchun `{ sixDayWeek: true }` bering.
- `addWorkdays` boshlangʻich kunni sanamaydi, manfiy son bilan orqaga sanaydi.
- **2026:** [Prezident farmoni](https://president.uz/oz/lists/view/8832) boʻyicha.
- **2027 dastlabki:** qoʻshimcha dam olish kunlari haqidagi farmon hali chiqmagan, Ramazon hayiti (9-mart) va Qurbon hayiti (16-may) sanalari taxminiy. Muhim muddatlar uchun rasmiy manbani tekshiring.
- Boshqa yillar uchun taxmin qilinmaydi, `RangeError` beradi.

## JSHSHIR va STIR

```js
import { isValidPinfl, isValidStir } from 'uzbek-kit';

isValidPinfl('31210632040244'); // true, qarordagi rasmiy misol
isValidPinfl('31210632040245'); // false, nazorat raqami xato
isValidStir('200000000');       // true
```

- JSHSHIRda uzunlik, tugʻilgan sana va nazorat raqami tekshiriladi. Qoida [1996-yilgi 200-son qarordan](https://lex.uz/ru/docs/444922) olingan. Bu qaror 2022-yilda yangisi bilan almashtirilgan, yangi matn bilan solishtirilmagan.
- STIRda faqat 9 ta raqam ekani tekshiriladi, nazorat raqamining formulasi [rasmiy hujjatda berilmagan](https://lex.uz/ru/docs/499477).
- `true` raqam haqiqatan berilganini bildirmaydi, faqat yozilishi toʻgʻri ekanini bildiradi.

## Ishlab chiqish

```bash
npm test
```

## Litsenziya

[MIT](LICENSE)
