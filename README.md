# Destebaşı Construction · портал агента

Статический сайт (GitHub Pages): витрина для агентов застройщика Destebaşı Construction (Северный Кипр) — Çanakkale 2, Çanakkale, The Velaris и участки Düzova, Dörtyol и Bafra. Регистрация агентов, подбор квартир, вилл и участков, калькулятор рассрочки и расходов покупателя, КП в PDF (с логотипом Destebaşı или под брендом агентства), оформленный текст для WhatsApp, админка застройщика. Пять языков: русский, английский, турецкий, польский, немецкий. Стиль: белый, тёмно-синий #0D1722 и золото, Cormorant Garamond + Manrope. Движок общий с порталами Carrington и Dörter.

- `data.js` собирается скриптом `build/build_data.py` из `build/data.tpl.js` (тексты) и `build/units.json` (юниты; `build/make_units.py` строит их из `build/source.json` — прайс-листа 2026 с Google Drive Destebaşı, как он был собран для первой версии портала, обновлён 14.10.2026).
- `app.js` — интерфейс, `pdf.js` — КП на canvas, `style.css` — стили, `i18n.js` + `i18n/dict.js` — переводы.
- `backend/` — сервер на Google Таблице и Apps Script (аккаунты агентов, КП, статусы юнитов, админка). Инструкция: `backend/SETUP.md`.
- `tests/` — проверки на Playwright с локальной копией сервера (`tests/mock/server.js`).
