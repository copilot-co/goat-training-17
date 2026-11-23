import { ConflictError, ValidationError } from "../shared/errors";

export type Warehouse = "denver" | "austin" | "seattle";

type StockTable = Record<string, Record<Warehouse, number>>;

const initialStock: StockTable = {
  "GOAT-X1-128": { denver: 120, austin: 80, seattle: 40 },
  "GOAT-X1-256": { denver: 60, austin: 30, seattle: 25 },
  "GOAT-LITE-64": { denver: 200, austin: 150, seattle: 90 },
  "GOAT-FOLD-512": { denver: 5, austin: 0, seattle: 3 },
};

let stock: StockTable = structuredClone(initialStock);

export function resetInventory(): void {
  stock = structuredClone(initialStock);
}

export function availableUnits(sku: string): number {
  const bySite = stock[sku];
  if (!bySite) return 0;
  return Object.values(bySite).reduce((sum, units) => sum + units, 0);
}

export function stockBySite(sku: string): Record<Warehouse, number> {
  return { ...(stock[sku] ?? { denver: 0, austin: 0, seattle: 0 }) };
}

/**
 * Reserves units, drawing from the warehouse with the most stock first.
 */
export function reserve(sku: string, quantity: number): void {
  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new ValidationError("Quantity must be a positive whole number");
  }
  if (availableUnits(sku) < quantity) {
    throw new ConflictError(`Not enough stock for ${sku}`);
  }
  let remaining = quantity;
  const sites = Object.entries(stock[sku]).sort(([, a], [, b]) => b - a) as [
    Warehouse,
    number,
  ][];
  for (const [site, units] of sites) {
    const take = Math.min(units, remaining);
    stock[sku][site] -= take;
    remaining -= take;
    if (remaining === 0) break;
  }
}
