# КПППК — React-фронтенд

Фронтенд сайта [КПППК](https://кпппк.рф/), переписанный с Vue 3 на **React 18 + TypeScript**.
Бэкенд (Django + Django Ninja) не меняется — фронтенд потребляет существующий REST API `/api/`.

## Стек

- **React 18** + **TypeScript**
- **Vite** — сборка и dev-сервер
- **React Router v6** — клиентский роутинг (SPA)
- **TanStack Query** — серверное состояние (кэш, загрузка, ошибки)
- **Tailwind CSS v3** — стилизация (utility-first, удобно для ИИ-генерации UI)
- **lucide-react** — иконки
- **class-variance-authority** + **tailwind-merge** — переиспользуемые UI-компоненты

## Структура

```
src/
├── main.tsx                # точка входа
├── App.tsx                 # провайдеры + роуты
├── index.css               # Tailwind + базовые стили + шрифт Museo
├── components/
│   ├── ui/                 # Button, Card, Modal, Loader, ScrollToTop
│   ├── layout/             # Header, Footer, TopNav, SideMenu, CookieBanner
│   └── common/             # ImageCarousel, NotFound, InternalServerError
├── views/                  # страницы (Landing, News, Programs, ...)
├── hooks/useApi.ts         # хуки TanStack Query + convertDate
├── services/api.ts         # типизированный fetch-клиент к /api
├── data/mainMenu.ts        # меню сайта (вынесено из Vue mainMenu.json)
├── types/index.ts          # типы данных и ответов API
└── lib/utils.ts            # cn() — склейка Tailwind-классов
```

## Запуск

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc + vite build -> dist/
```

## Интеграция с Django (без изменения бэкенда)

Django уже раздаёт `mysite/templates/index.html` как SPA-шелл для всех маршрутов
(catch-all `re_path(r'^.*$', ...)`), а статику — из `mysite/static/`.

После `npm run build` выполните:

```bash
./scripts/copy-to-django.sh
```

Скрипт:
1. собирает React (`vite build`);
2. копирует `dist/index.html` → `mysite/templates/index.html` и правит пути ассетов на `/static/assets/...`;
3. копирует JS/CSS/картинки/шрифты в `mysite/static/assets/`.

После этого перезапустите Django — `collectstatic` не требуется.

> В dev-режиме запросы к API идут на тот же origin (`/api`). Если фронт и бэк на разных
> портах, задайте `VITE_API_BASE` (см. `.env.example`).

## Как добавить/изменить UI (для ИИ-генерации)

- **Цвета/шрифты** — `tailwind.config.js` (палитра `primary`, `accent`, `danger`, шрифт `museo`).
- **Новая страница** — создайте компонент в `src/views/`, добавьте `<Route>` в `src/App.tsx`.
- **Новый эндпоинт** — добавьте метод в `src/services/api.ts`, тип в `src/types/index.ts`,
  хук в `src/hooks/useApi.ts`.
- **Переиспользуемые элементы** — `src/components/ui/`.