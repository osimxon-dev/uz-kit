# uz-kit

Oʻzbek dasturchilari uchun kichik funksiyalar toʻplami. Tashqi kutubxonalarsiz, Node.js 20+ va brauzerda ishlaydi.

## Oʻrnatish

```bash
npm install github:osimxon-dev/uz-kit
```

## Lotin ↔ kirill

```js
import { toCyrillic, toLatin } from 'uz-kit';

toCyrillic("Oʻzbekiston, Toshkent shahri"); // 'Ўзбекистон, Тошкент шаҳри'
toLatin('Меъёр, Исҳоқ, концерт');           // 'Meʼyor, Isʼhoq, konsert'
```

- Lotin natijasi amaldagi (1995) alifboda: `oʻ`, `gʻ`, `sh`, `ch`.
- Kirishda apostrofning har qanday turi qabul qilinadi: `'`, `ʻ`, `ʼ`, `‘`, `’`.
- Lotindan kirillga oʻgirishda `ь`, `ъ` va `ц` ni faqat harflardan tiklab boʻlmaydi. Koʻp uchraydigan soʻzlar uchun roʻyxat bor (`src/translit.js`, `STEMS`), qolganlari harfma-harf oʻgiriladi: `sirk` → `сирк`.
- Rim raqamlari, havolalar va xorijiy soʻzlar ajratilmaydi: `XXI` → `ХХИ`.

## Sonni soʻz bilan yozish

```js
import { numberToWords, toCyrillic } from 'uz-kit';

`${numberToWords(1250000)} soʻm`; // 'bir million ikki yuz ellik ming soʻm'
toCyrillic(numberToWords(45));    // 'қирқ беш'
```

- Hujjatlarda bir xil oʻqilishi uchun 100 va 1000 doim `bir yuz`, `bir ming` deb yoziladi.
- Faqat butun son qabul qilinadi. Kasr yoki aniqligi yoʻqolgan son yaxlitlanmaydi, `TypeError` beradi. 2^53 va undan katta sonlar uchun `BigInt` bering (10^18 dan kichik).

## Ishlab chiqish

```bash
npm test
```

## Litsenziya

[MIT](LICENSE)
