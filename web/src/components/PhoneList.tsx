import type { Phone } from "../types";
import { PhoneCard } from "./PhoneCard";

export function PhoneList({ phones }: { phones: Phone[] }) {
  return (
    <section aria-labelledby="phones-heading">
      <h2 id="phones-heading">Phones</h2>
      <ul className="grid">
        {phones.map((phone) => (
          <PhoneCard key={phone.sku} phone={phone} />
        ))}
      </ul>
    </section>
  );
}
