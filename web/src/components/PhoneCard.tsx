import { formatCents } from "../money";
import type { Phone } from "../types";

export function PhoneCard({ phone }: { phone: Phone }) {
  const features = [`${phone.storageGb}GB`];
  if (phone.supports5g) features.push("5G");
  if (phone.esimCapable) features.push("eSIM");

  return (
    <li className="card">
      <h3>{phone.name}</h3>
      <p>{features.join(" | ")}</p>
      <p className="price">{formatCents(phone.priceCents)}</p>
      <p className="stock">{phone.inStock > 0 ? `${phone.inStock} in stock` : "Out of stock"}</p>
    </li>
  );
}
