# ShopChop (React + Vite + Go)

## Запуск

Из корня проекта (Go 1.22 или новее).

```bash
npm install
npm run build
go run .
```

Откройте http://127.0.0.1:8080. Go раздаёт сайт из `dist/` и обслуживает `/api/cart`.

Для разработки запустите `go run .` и `npm run dev` в отдельных терминалах. Откройте адрес, который выведет Vite. Vite направляет запросы `/api` на Go.

Корзина хранится в памяти сервера отдельно для каждого браузера. При перезапуске Go корзины сбрасываются.

## Структура

- `src/data/products.json` — общий каталог для React и Go
- `main.go` — сервер корзины и раздача сборки сайта
- `src/pages/` — Home, Catalog, Product (один компонент на все товары), About, Contacts
- `src/components/` — Header, Footer, ProductCard, Modal, AppModals, OrderDialog, Faq, Layout
- `src/context/FavoritesContext.jsx` — избранное (сохраняется в localStorage)
- Маршруты: `/`, `/catalog`, `/product/:id`, `/about`, `/contacts`

## Публикация

Соберите сайт командой `npm run build` и разместите `dist/` вместе с Go-сервером. Сервер нужно запускать из папки, где находится `dist/`. Адрес прослушивания задаётся переменной `SHOPCHOP_ADDR`.
