# SauceDemo
Repositorio para practicar automatización con página de SauceDemo en Playwright.

Automatización E2E de [saucedemo.com](https://www.saucedemo.com/) con **Playwright Test + TypeScript**, patrón **Page Object Model (POM)** y reporte **Serenity BDD** (vía [Serenity/JS](https://serenity-js.org/)).

## Escenario automatizado

`tests/purchase/select-product.spec.ts`: un usuario estándar inicia sesión, selecciona el producto **Sauce Labs Backpack**, valida su detalle, lo agrega al carrito y verifica que esté en el carrito. Entre cada paso hay una espera de **1.2 segundos**.

## Estructura

```text
├── playwright.config.ts        # Config de Playwright + reporter de Serenity/JS
├── scripts/run-tests.mjs       # Ejecuta pruebas y siempre genera el reporte
├── src/
│   ├── config/environment.ts   # URL, credenciales, delay y navegador (sobrescribibles por variables de entorno)
│   ├── data/products.ts        # Datos de prueba
│   ├── fixtures.ts             # Inyección de Page Objects en los tests
│   ├── pages/                  # Page Objects (BasePage, LoginPage, InventoryPage, ProductDetailPage, CartPage)
│   └── support/StepReporter.ts # Publica cada paso en Serenity (con captura) y aplica el delay
└── tests/                      # Especificaciones
```

## Requisitos

- Node.js 18+
- Java 17+ (para generar el reporte Serenity BDD)
- Google Chrome instalado (o cambia `BROWSER_CHANNEL`)

## Uso

```bash
npm install          # instala dependencias y descarga Serenity BDD CLI
npm test             # limpia, ejecuta las pruebas y genera el reporte
```

Reporte Serenity: `target/site/serenity/index.html`
Reporte Playwright: `target/playwright-report/index.html`

### Variables de entorno

| Variable | Default | Descripción |
|---|---|---|
| `BASE_URL` | `https://www.saucedemo.com` | URL de la aplicación |
| `SAUCE_USERNAME` / `SAUCE_PASSWORD` | `standard_user` / `secret_sauce` | Credenciales |
| `STEP_DELAY_MS` | `1200` | Espera entre pasos (ms) |
| `BROWSER_CHANNEL` | `chrome` | Canal del navegador (`chrome`, `msedge`, `chromium`) |
| `HEADLESS` | `false` | `true` para ejecutar sin interfaz |
