# AAA Studio — портфолио на Next.js

Перенос статического HTML-лендинга на **Next.js (App Router) + TypeScript + React**.
Стили оставлены один-в-один, интерактив переписан на хуки React, контент разбит на компоненты.

## Запуск

```bash
npm install
npm run dev      # http://localhost:3000
```

Сборка прода:

```bash
npm run build
npm start
```

Деплой: проще всего на **Vercel** (импортируешь репозиторий — деплой автоматический).

## Структура

```
app/
  layout.tsx          # <html>, метаданные, импорт globals.css, ScrollReveal
  page.tsx            # собирает все секции из компонентов
  globals.css         # ВЕСЬ CSS из исходного HTML, без изменений
  components/
    Header.tsx        # "use client" — тень при скролле + бургер (useState/useEffect)
    Hero.tsx          # первый экран + спек-карточка
    Services.tsx      # услуги (данные массивом + map)
    About.tsx         # «Почему я» (founder)
    Cases.tsx         # секция кейсов: FlagshipCase + ProjectCard
    FlagshipCase.tsx  # кейс TrustScan
    ProjectCard.tsx   # переиспользуемая карточка демо-проекта
    Process.tsx       # процесс
    Trust.tsx         # стек + гарантии
    Reviews.tsx       # честный блок отзывов
    Faq.tsx           # "use client" — аккордеон (useState/useRef)
    FinalCta.tsx      # финальный CTA
    Footer.tsx        # подвал
    ScrollReveal.tsx  # "use client" — IntersectionObserver на useEffect
public/
  demos/              # три демо-сайта (открываются из карточек кейсов)
```

Большинство компонентов — серверные (статичные). Клиентскими помечены только те,
где есть интерактив: `Header`, `Faq`, `ScrollReveal`. Это идиоматично для App Router.

## Стили

Это обычный CSS (не Tailwind). Весь он лежит в `app/globals.css` и подключается
один раз в `app/layout.tsx` (`import "./globals.css"`). Классы глобальные, как и
в исходном HTML, — для одностраничника это правильный и простой выбор.
Если позже захочешь изоляции, можно перевести в CSS Modules, но без необходимости
этого делать не стоит.

## Интерактив (бывшие inline-скрипты → хуки)

- Тень шапки при скролле → `useState` + `useEffect` в `Header.tsx`.
- Бургер-меню → обработчик `onClick` (скролл к секции услуг).
- Аккордеон FAQ → `useState` (открыто/закрыто) + `useRef` для плавной высоты в `Faq.tsx`.
- Появление блоков `.reveal` при скролле → `ScrollReveal.tsx` (IntersectionObserver
  в `useEffect`). Учитывает `prefers-reduced-motion`.

## Картинки и next/image — важно

В текущем дизайне **нет растровых картинок**: все иконки — это inline-SVG, а
«скриншот» дашборда TrustScan и плашки демо нарисованы на CSS. SVG не нужно
прогонять через `<Image>` — это уже оптимально.

`<Image>` понадобится, когда добавишь реальные изображения (скриншоты TrustScan,
фото, превью кейсов). Тогда:

1. Положи файл в `public/`, например `public/trustscan-dashboard.png`.
2. Используй компонент:

```tsx
import Image from "next/image";

<Image
  src="/trustscan-dashboard.png"
  alt="Дашборд TrustScan"
  width={520}
  height={360}
  style={{ width: "80%", height: "auto", borderRadius: 14 }}
/>
```

Готовое место под это уже размечено комментарием в `FlagshipCase.tsx`.
Для внешних доменов добавь `images.remotePatterns` в `next.config.mjs`.

## Что заменить перед публикацией

- Ссылки кнопок «Обсудить проект / Написать в Telegram / Стать первым клиентом»
  (сейчас `#`) → твой личный Telegram.
- «Открыть TrustScan» → ссылка на реальный продукт.
- Email и GitHub в футере.

## Рекомендация по шрифтам (необязательно)

Сейчас шрифты грузятся через `@import` в `globals.css` (просто и работает).
Для максимальной оптимизации переедь на `next/font/google` — это убирает внешний
запрос и предотвращает сдвиг layout. Тогда задай шрифты как CSS-переменные и
поменяй три `font-family` в `globals.css` на `var(--font-...)`.
