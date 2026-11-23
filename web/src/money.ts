export function formatCents(cents: number): string {
  const dollars = Math.trunc(cents / 100);
  const remainder = Math.abs(cents % 100).toString().padStart(2, "0");
  return `$${dollars.toLocaleString("en-US")}.${remainder}`;
}
