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

## Ishlab chiqish

```bash
npm test
```

## Litsenziya

[MIT](LICENSE)
