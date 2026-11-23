export type Currency = "USD";

export interface Money {
  amountCents: number;
  currency: Currency;
}

export function money(amountCents: number, currency: Currency = "USD"): Money {
  if (!Number.isInteger(amountCents)) {
    throw new Error(`Money must be whole cents, received ${amountCents}`);
  }
  return { amountCents, currency };
}

export function formatCents(amountCents: number): string {
  return `$${(amountCents / 100).toFixed(2)}`;
}

export function percentOf(amountCents: number, rate: number): number {
  return Math.round(amountCents * rate);
}
