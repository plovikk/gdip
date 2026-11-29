# Asset Naming Convention — MindMetric

Единый стандарт именования, форматов и хранения статических графических ресурсов проекта **MindMetric**.

## 1. Общие правила
1. **Только `kebab-case`:** слова разделяются дефисом (`-`). Запрещены пробелы, подчёркивания (`_`), заглавные буквы и кириллица.
2. **Транслитерация:** имена файлов даются на английском языке (либо латиницей для имён собственных, например `elena-smirnova`).
3. **Размеры и плотность:** для растровых изображений и унифицированных иконок указываются габариты (`24`, `400x400`) и ретина-множитель (`@2x`, `@3x`).
4. **Суффикс состояния/варианта:** добавляется в конец имени перед расширением (`-inverse`, `-mono`, `-disabled`).
5. **Путь хранения:** все оптимизированные ассеты хранятся строго в `/public/assets/{type}/`. Исходники до сжатия в кодовую базу не включаются.

---

## 2. Спецификация по типам ассетов

| Тип ассета | Папка | Шаблон имени | Формат(ы) | Требования к оптимизации |
| :--- | :--- | :--- | :--- | :--- |
| **Иконки UI** | `/public/assets/icons/` | `icon-{name}-{size}.svg` | SVG | Единый `viewBox="0 0 24 24"`, `currentColor`, сжатие через `svgo` |
| **Логотипы** | `/public/assets/logos/` | `logo-{variant}.svg` | SVG | Варианты `full`, `short`, `mono`, `inverse`; без растровых вставок |
| **Иллюстрации** | `/public/assets/illustrations/` | `illustration-{state}.svg`<br>`illustration-{state}@2x.png` | SVG / PNG@2x | Сжатие SVG через `svgo`; PNG для сложных градиентов |
| **Фотографии** | `/public/assets/photos/` | `photo-{role}-{slug}-{WxH}[@2x].{ext}` | AVIF + WEBP + JPG | Нарезка `1x` (400×400) и `2x` (800×800), подключение через `<picture>` + `srcset` |
| **Обложки / OG** | `/public/assets/og/` | `og-{page}.png` | PNG @1x | Фиксированный размер `1200×630` для соцсетей и мессенджеров |
| **Favicon** | `/public/assets/favicons/` | `favicon-{size}.{ext}` | ICO + PNG + SVG | Набор `16`, `32`, `180` (Apple Touch), `512` (PWA) |
| **Шрифты** | `/public/assets/fonts/` | `{family}-{weight}-subset.{ext}` | WOFF2 + WOFF | Сабсеты `Latin + Cyrillic`, загрузка с `font-display: swap` |

---

## 3. Примеры корректного и некорректного именования (Do / Don't)

### Иконки UI
* **Правильно:** `icon-shield-24.svg`, `icon-clock-24.svg`, `icon-search-24.svg`, `icon-alert-24.svg`
* **Неправильно:** `shield.svg`, `иконка_часов.svg`, `Icon Search.svg`

### Логотипы
* **Правильно:** `logo-full.svg`, `logo-short.svg`, `logo-mono.svg`, `logo-inverse.svg`
* **Неправильно:** `MindMetric Logo Final (2).svg`, `logo_dark_bg.png`

### Иллюстрации (включая empty / error состояния)
* **Правильно:** `illustration-mental-balance.svg`, `illustration-breathing-cycle.svg`, `illustration-empty-catalog.svg`, `illustration-error-404.svg`, `illustration-passport-doc.svg`
* **Неправильно:** `girl_meditation.png`, `404-final.svg`, `Картинка1.svg`

### Фотографии экспертов и материалов самопомощи
* **Правильно:**
  * `photo-expert-elena-smirnova-400x400.avif`
  * `photo-expert-elena-smirnova-400x400@2x.webp`
  * `photo-article-sleep-hygiene-640x360.webp`
* **Неправильно:** `DSC_0456.jpg`, `Елена Смирнова фото.png`, `avatar@2x.jpg`