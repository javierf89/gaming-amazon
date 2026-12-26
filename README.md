# Gaming Amazon — Radar en Vivo de Precios y Cupones

Aplicación web en español desplegada en **Cloudflare Workers** con respaldo automático en **GitHub Actions** para rastrear **en vivo** todos los productos gaming más baratos de Amazon con enlaces directos (`amazon.com/dp/{ASIN}` cuando está disponible), códigos promocionales copiables y cupones en página.

## Enlaces en vivo

- **Web pública (Cloudflare Workers):** https://gaming-amazon.cruzjostin987.workers.dev
- **API de ofertas en vivo:** https://gaming-amazon.cruzjostin987.workers.dev/api/deals
- **Búsqueda en vivo bajo demanda:** `https://gaming-amazon.cruzjostin987.workers.dev/api/search?q=dualsense`
- **Estado de la API:** https://gaming-amazon.cruzjostin987.workers.dev/api/health
- **Repositorio GitHub:** https://github.com/javierf89/gaming-amazon
- **App hermana (Parlantes):** https://parlantes-amazon.cruzjostin987.workers.dev

## Cobertura (10 categorías + 6 plataformas + 27 feeds RSS en vivo)

- **Categorías**: *Mouses / Ratones*, *Teclados*, *Headsets / Audio*, *Monitores*, *Mandos / Controles*, *Consolas y Juegos*, *Componentes y SSD*, *Laptops y PCs*, *Streaming y Captura* y *Sillas y Setup*.
- **Plataformas**: *PC*, *PlayStation (PS5/PS4)*, *Xbox (Series X|S)*, *Nintendo Switch*, *Steam Deck / Portátiles* y *VR / Meta Quest*.
- **Marcas dedicadas**: Logitech G, Razer, Corsair, HyperX, SteelSeries, 8BitDo, Turtle Beach, Redragon, Keychron, Elgato, ASUS ROG / TUF, PlayStation, Nintendo, Xbox, Samsung Odyssey, LG UltraGear, MSI y más.

## Actualización automática híbrida

- **Pantalla en vivo**: sondeo cada **60 segundos** con indicador regresivo, pausa cuando la pestaña está oculta, botón **Auto** y etiquetas **Nuevo** / **Bajó \$X.XX**.
- **Cloudflare Workers + KV**: caché *stale-while-revalidate* (`Cache-Control: no-store`) y Cron Trigger cada **15 minutos** sobre `GAMING_DEALS_KV`.
- **GitHub Actions**: ejecuta `fetch-deals.mjs` y `verify-deals.mjs` cada **hora** y respalda `public/data/deals.json`.

## Comandos

```bash
npm run fetch
npm run verify
CLOUDFLARE_ACCOUNT_ID=40b53ab61fa134033e9576e58b1f7960 npm run deploy
```

## Aviso

Los precios, existencias y cupones de Amazon cambian en cualquier momento sin previo aviso. Verifica el precio final y la casilla del cupón en Amazon antes de completar tu compra.
