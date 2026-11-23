# GOAT store

GOAT is a phone company with many moving parts: a phone catalog, mobile plans, stock across
warehouses, checkout, billing, and support. This repository is the GOAT store: an Express API, a
static storefront, and Vitest tests, written in TypeScript.

The app is small enough to read in one sitting and large enough to have real dependencies between
modules, which makes it a useful sample for demos, workshops, and agent exercises.

## Requirements

- Node.js 20 or later

## Quick start

```bash
npm ci
npm run check                 # typecheck, tests, build
npm run build && npm start    # http://localhost:3000
```

For live reload while editing, use `npm run dev`.

## Commands

| Command | What it does |
|---|---|
| `npm ci` | Install dependencies from `package-lock.json` |
| `npm run typecheck` | TypeScript check (CI step "TypeScript") |
| `npm test` | Vitest tests. Vitest does not type-check. |
| `npm run build` | Compile to `dist/` |
| `npm start` | Run the compiled server on port 3000 (set `PORT` to change it) |
| `npm run dev` | Run from source with reload |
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
| Storefront | `public/` | Static web page that calls the API |

Billing reads the orders that checkout produces, so a change to the `Order` type in
`src/orders/orders.ts` reaches `src/billing/invoice.ts` and the storefront.

## Conventions

- Money is stored in whole cents. Never use floating point dollars.
- Tests build orders with `checkout()` instead of writing `Order` object literals.

## CI

`.github/workflows/ci.yml` runs on pull requests and on pushes to `main`. The **CI / Build** job
runs Install, TypeScript, Test, and Compile in that order.
