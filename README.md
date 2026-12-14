# Сайт-портфолио · Backend

**Опубликован:** https://xpolyfishi.github.io/
**Репозиторий:** https://github.com/Xpolyfishi/Xpolyfishi.github.io

Одностраничный адаптивный сайт-портфолио junior backend-разработчика.
Свёрстан на чистом HTML, CSS и JavaScript — без фреймворков, сборщиков и
внешних библиотек, поэтому открывается офлайн и просто публикуется.

![Первый экран сайта](img/preview.png)

## Стек

- **HTML5** — семантическая разметка, ARIA-атрибуты, skip-link.
- **CSS3** — Grid и Flexbox, custom properties, адаптив от 320 px,
  `prefers-reduced-motion`.
- **JavaScript (ES6)** — мобильное меню, подсветка активного раздела,
  анимации на `IntersectionObserver`, копирование e-mail.
- **GitHub Pages** — публикация из ветки `main`, папка `/ (root)`.

Внешних библиотек, CDN, шрифтов и картинок нет: иконки — встроенный SVG,
обложки проектов — CSS-градиенты.

## Структура

```
portfolio/
├── index.html          # разметка и весь контент
├── css/
│   └── styles.css      # стили, адаптив, анимации
├── js/
│   └── script.js       # меню, подсветка разделов, копирование e-mail
├── img/
│   └── preview.png     # скриншот для README
├── favicon.svg         # иконка сайта
├── .gitignore
└── README.md
```

## Как открыть

1. Двойной клик по `index.html` — сайт откроется в браузере.
2. Либо локальный сервер:

```bash
cd portfolio
python -m http.server 8000
```

Затем откройте `http://localhost:8000`.

## Разделы

- **О себе** — 2–3 абзаца и карточка с краткими фактами.
- **Навыки** — hard skills, soft skills, инструменты; оценка 1–5 и полоса.
- **Проекты** — Telegram-бот магазина, VPN-менеджер и этот сайт.
- **Контакты** — e-mail, Telegram, GitHub.

## Проверено

- Адаптивность: 320, 360, 390, 768, 1024, 1440 px — горизонтального скролла нет.
- Мобильное меню: открытие/закрытие, `aria-expanded`, закрытие по `Escape`.
- Клавиатурная навигация, `skip-link`, видимый фокус.
- `prefers-reduced-motion` — анимации отключаются.
- Консоль браузера без ошибок.

## Безопасность

- **HTTPS.** GitHub Pages, `http://` отвечает `301` на `https://`, HSTS —
  `max-age=31556952`.
- **CSP.** `Content-Security-Policy` через мета-тег: только свои скрипты,
  стили, шрифты и картинки, без `unsafe-inline`.
- **Referrer-Policy.** `strict-origin-when-cross-origin`; у внешних ссылок —
  `rel="noopener noreferrer" referrerpolicy="no-referrer"`.
- **Данные.** Cookies, аналитики и форм нет; персональные данные не собираются.
- **Зависимости.** Внешних библиотек нет — обновлять нечего.

## Контакты

- Сайт: https://xpolyfishi.github.io/
- GitHub: https://github.com/Xpolyfishi
