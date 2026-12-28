# Mis finanzas

App para registrar ingresos y egresos, poner presupuestos, seguir metas de ahorro y recibir sugerencias para ahorrar más. Funciona en el navegador y se puede instalar con su propio ícono.

- Montos en guaraníes, con vista y conversor en dólares.
- Categorías propias, movimientos fijos, exportación a CSV y copia de seguridad.
- Funciona sin internet, salvo para actualizar la cotización del dólar.

## Dónde quedan los datos

En el navegador de cada dispositivo. Este repositorio solo tiene el código. **No subas aquí tus copias de seguridad (`mis-finanzas-copia-*.json`) ni tus archivos CSV.**

## Ponerla en línea con GitHub Pages

**Settings → Pages → Deploy from a branch → `main` y `/ (root)` → Save.** Con una cuenta gratuita, el repositorio debe ser público.

## Archivos

| Archivo | Qué hace |
|---|---|
| `index.html` | Pantallas, cálculos y sugerencias |
| `local.js` | Guardado en el dispositivo, cotización e instalación |
| `sw.js` | Uso sin internet |
| `manifest.webmanifest`, `icon-*.png` | Nombre e íconos |

Cotización: [Exchange Rate API](https://www.exchangerate-api.com), con [currency-api](https://github.com/fawazahmed0/exchange-api) como respaldo.
