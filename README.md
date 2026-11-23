# GOAT store

GOAT is a phone company with many moving parts: a phone catalog, mobile plans, stock across
warehouses, checkout, billing, and support. This repository is the GOAT store: an Express API, a
React storefront, and Vitest and Playwright tests, written in TypeScript.

The app is small enough to read in one sitting and large enough to have real dependencies between
modules, which makes it a useful sample for demos, workshops, and agent exercises.

## Requirements

- Node.js 20 or later (`.nvmrc` pins 20), or Docker, or a GitHub Codespace

## Quick start

### Local clone or fork

```bash
npm ci
npm run check                 # typecheck, tests, build
npm start                     # http://localhost:3000
```

For live reload while editing, run `npm run dev` and open http://localhost:5173.

### Codespaces

Open the repository in a codespace. The dev container installs Node 20 and runs `npm ci`. Then run
`npm run dev` and open the forwarded port 5173, or `npm run build && npm start` for port 3000.

### Docker

```bash
docker compose up --build     # http://localhost:3000
```

The image builds the API and storefront and serves both on port 3000.

## Ports

| Port | What runs there |
|---|---|
| 3000 | Express API under `/api`, plus the built storefront from `web/dist/` (`PORT` overrides) |
| 5173 | Vite dev server for the storefront during `npm run dev`. It forwards `/api` to port 3000. |

## Commands

| Command | What it does |
|---|---|
| `npm ci` | Install dependencies from `package-lock.json` |
| `npm run typecheck` | TypeScript check for the API and the storefront (CI step "TypeScript") |
| `npm test` | Vitest: API tests and storefront component tests. Vitest does not type-check. |
| `npm run build` | Compile the API to `dist/` and the storefront to `web/dist/` |
| `npm start` | Run the compiled server on port 3000 |
| `npm run dev` | Run the API and the storefront dev server together with reload |
| `npm run dev:api` | Run only the API from source with reload |
| `npm run dev:web` | Run only the storefront dev server |
| `npm run test:e2e` | Playwright smoke test against `npm start`. Run `npm run build` and `npx playwright install chromium` first. |
| `npm run check` | Typecheck, test, and build in one step |

## Modules

| Module | File | What it does |
|---|---|---|
| Catalog | `src/catalog/phones.ts` | Phones, storage options, prices, eSIM support |
| Plans | `src/plans/plans.ts` | Monthly plans and phone compatibility |
| Inventory | `src/inventory/inventory.ts` | Stock across three warehouses and reservations |
| Orders | `src/orders/orders.ts` | Checkout: subtotal, sales tax, total |
| Billing | `src/billing/invoice.ts` | First invoice: device charge plus first month |
| Support | `src/support/tickets.ts` | Support tickets and priority rules |
| Shared | `src/shared/` | Money helpers and API errors |
| API | `src/app.ts` | Express routes under `/api` |
| Storefront | `web/` | React storefront that calls the API |

Billing reads the orders that checkout produces, so a change to the `Order` type in
`src/orders/orders.ts` reaches `src/billing/invoice.ts`. The storefront declares its own response
types in `web/src/types.ts` and does not import server code.

## Storefront

The storefront is React 18 with Vite and TypeScript. Components live in `web/src/components/`:

| Component | What it does |
|---|---|
| `App` | Loads phones and plans, holds selection and order state |
| `Header` | Brand and tagline |
| `PhoneList` | Grid of phone cards |
| `PhoneCard` | Name, storage, 5G and eSIM tags, price, stock |
| `CheckoutForm` | Phone, plan, and quantity fields; submits the order |
| `OrderConfirmation` | Order number and total, or the error message |

`web/src/api.ts` wraps the API calls, `web/src/money.ts` formats cents, and `web/src/styles.css`
holds the styles. Component tests sit next to each component as `*.test.tsx` and use React Testing
Library. The Playwright smoke test is in `e2e/`.

## Conventions

- Money is stored in whole cents. Never use floating point dollars.
- Tests build orders with `checkout()` instead of writing `Order` object literals.

## CI

`.github/workflows/ci.yml` runs on pull requests and on pushes to `main`. The **CI / Build** job
runs Install, TypeScript, Test, and Compile in that order, covering the API and the storefront.
The **CI / Storefront smoke** job runs after Build passes and runs the Playwright smoke test.
