# Контрольная работа №5 — React SPA «SuperTutor»

Тема: «Компонентная frontend-разработка: SPA-версия интернет-магазина на React».

**Студент:** ФИО, группа
**Дисциплина:** Фронтенд и бэкенд разработка (РТУ МИРЭА, ИПТИП)
**Опубликованная версия:** https://ВАШ_ЛОГИН.github.io/kr5-react-shop/ *(после деплоя, см. раздел «Публикация»)*

## Описание

Одностраничное приложение (SPA) — каталог курсов и репетиторов из КР №1–№4, переписанный на **React 19 + Vite** с оформлением на **Material UI**. Страницы переключаются без перезагрузки (React Router), данные загружаются через отдельный API-слой, корзина и избранное хранятся в `localStorage`.

## Запуск

```bash
npm install
npm run dev       # http://localhost:5173/
npm run build     # production-сборка в dist/
npm run preview   # просмотр сборки: http://localhost:4173/
```

Нужен Node.js 18+ (проверка: `node -v`).

## Маршруты

| Маршрут | Компонент | Назначение |
| --- | --- | --- |
| `/` | `HomePage` | главная: hero, категории, преимущества, популярные курсы |
| `/catalog` | `CatalogPage` | каталог: поиск, категория, сортировка, «только в наличии», пагинация |
| `/catalog/:productId` | `ProductPage` | страница курса по параметру маршрута; для несуществующего id — «Товар не найден» |
| `/category/:categoryId` | `CatalogPage` | каталог одной категории (доработка) |
| `/favorites` | `FavoritesPage` | избранные курсы (доработка) |
| `/cart` | `CartPage` | корзина, промокод, итоговая сумма |
| `/order` | `OrderPage` | форма заявки (`/order?course=3` — предмет выбирается сам) |
| `*` | `NotFoundPage` | страница 404 |

## Структура проекта

```text
kr5-react-shop/
├── public/
│   ├── products.json          # данные: 10 курсов (источник вместо backend)
│   ├── images/                # картинки (jpg + webp, 320/480/720 px)
│   └── _redirects             # правило SPA для Netlify
├── scripts/copy-404.js        # после сборки копирует index.html в 404.html (GitHub Pages)
├── src/
│   ├── api/productsApi.js     # API-слой: getProducts, getProductById, createOrder
│   ├── components/            # Header, Footer, ProductCard, ProductList, CatalogControls,
│   │                          # FormField, PriceBlock, QuantityControl, ProductImage,
│   │                          # LoadingGrid, ErrorMessage, EmptyState
│   ├── context/               # ProductsContext, ShopContext, NoticeContext
│   ├── hooks/                 # useLocalStorage, useDocumentTitle
│   ├── pages/                 # HomePage, CatalogPage, ProductPage, FavoritesPage,
│   │                          # CartPage, OrderPage, NotFoundPage
│   ├── theme/                 # muiTheme.js, ColorModeContext.jsx (светлая/тёмная тема)
│   ├── utils/                 # productUtils.js, cartUtils.js, formValidation.js, storage.js
│   ├── App.jsx, App.css, index.css, main.jsx
├── index.html, vite.config.js, vercel.json, package.json
└── README.md
```

## Как устроен код

- **Компоненты и props.** `ProductList` получает массив товаров и через `map()` создаёт `ProductCard` с обязательным `key`. `CatalogControls` и `FormField` ничего не хранят: значения и обработчики приходят через props.
- **Состояние (`useState`).** В `CatalogPage` хранятся фильтры и номер страницы; список для показа не хранится, а вычисляется из `products` и `filters` функцией `getVisibleProducts` (обёрнута в `useMemo`).
- **Эффекты (`useEffect`).** `ProductsProvider` загружает каталог один раз и отменяет запрос (`AbortController`) при размонтировании; `ProductPage` загружает товар по `productId` из адреса; `useLocalStorage` записывает состояние в `localStorage`.
- **Controlled-форма.** Значение каждого поля берётся из `formData`, `onChange` обновляет состояние. Ошибки — результат функции `validateOrderForm(data)`: объект `{ поле: 'текст' }`. Ошибки показываются после первого `blur` поля или после попытки отправки (`error` + `helperText` у MUI).
- **Контекст.** `ShopContext` хранит корзину, избранное и промокод; любой компонент получает их через `useShop()` без передачи props через все уровни.
- **API-слой.** Компоненты не вызывают `fetch` напрямую. `productsApi.js` содержит `requestJson` (проверка `response.ok`, выброс ошибки), `getProducts()`, `getProductById(id)` и `createOrder(order)` (имитация отправки). Для подключения backend нужно заменить адреса `PRODUCTS_URL` и `ORDERS_URL`.
- **Состояния интерфейса.** Загрузка — скелетоны (`LoadingGrid`), ошибка — `Alert` с кнопкой «Повторить», пустые результаты — `EmptyState`.

## Реализованные требования

Vite-проект; компонентная структура; каталог и карточки; поиск, фильтр по категории и сортировка (цена, название, рейтинг); страница товара по `:productId`; форма заявки с валидацией; маршрутизация и 404; API/mock-слой; README.

## Самостоятельные доработки

1. **Корзина:** добавление, удаление, изменение количества часов, значок в шапке.
2. **Расчёты:** сумма (`reduce`), скидки на курсы, промокоды `SUPER10` (−10%) и `FRIEND500` (−500 ₽), итог.
3. **localStorage:** корзина, избранное, промокод, тема и черновик формы (данные проверяются при чтении).
4. **Дополнительные страницы:** избранное, страницы категорий `/category/:id`, главная со списком категорий.
5. **Форма:** маска телефона, проверка даты, счётчик символов, черновик, имитация отправки с блокировкой кнопки, очистка корзины после отправки, фокус на первое поле с ошибкой.
6. **API и загрузка:** `AbortController`, повторная загрузка при ошибке, `createOrder`, имитация задержки сети (`MOCK_DELAY_MS`).
7. **Интерфейс:** Material UI, тема в цветах проекта, светлая/тёмная тема с сохранением, скелетоны, снекбар вместо `alert`, пагинация (по 6 курсов).
8. **Адаптивность и доступность:** сетки меняются на 360/768/1200 px, меню «Меню» на телефоне, `skip-link`, `aria-label` у кнопок, видимый фокус, контрастные цвета.
9. **Публикация:** `vercel.json`, `public/_redirects`, `scripts/copy-404.js`, `base` в `vite.config.js`.

## Как проверить

1. `npm run dev`, открыть `/`, `/catalog`, `/catalog/1`, `/catalog/999` («Товар не найден»), `/order`, `/cart`, `/unknown-page` (404).
2. Каталог: поиск «физ»; сортировка по цене; «Только со свободными местами»; поиск «zzz» — пустое состояние; страница 2 в пагинации.
3. Нажать ♡ у курса и добавить курсы в корзину; в `/cart` изменить часы, применить `SUPER10`, перезагрузить страницу — данные сохранились.
4. `/order`: отправить пустую форму — ошибки под полями; заполнить, ввести телефон `89001234567` (применится маска); обновить страницу — черновик сохранился; отправить — сообщение об успехе, корзина очищена.
5. Проверить ошибку загрузки: временно переименовать `public/products.json` и открыть каталог — появится сообщение с кнопкой «Повторить».
6. Переключить тему кнопкой ☀/☾ в шапке, уменьшить окно до 360 px.
7. DevTools → Console: ошибок нет.

## Публикация

- **Vercel / Netlify:** импортировать репозиторий, команда сборки `npm run build`, папка `dist`. Правила для SPA уже добавлены (`vercel.json`, `public/_redirects`).
- **GitHub Pages:** `VITE_BASE=/kr5-react-shop/ npm run build`, содержимое `dist/` опубликовать (например, пакетом `gh-pages`: `npx gh-pages -d dist`). `404.html` создаётся автоматически.

## Git

Рекомендуемые ветки по практикам: `feature/react-structure`, `feature/state-catalog`, `feature/forms-storage`, `feature/react-router`, `feature/api-layer`, `feature/material-ui`; слияние в `main` через Pull Request.

## Используемые технологии

React 19, Vite, React Router, Material UI (MUI) + Emotion, JavaScript (ES6+), localStorage, Git, GitHub.
