import { useId, useState, type FormEvent } from "react";
import { formatCents } from "../money";
import type { OrderRequest, Phone, Plan } from "../types";

interface CheckoutFormProps {
  phones: Phone[];
  plans: Plan[];
  submitting: boolean;
  onSubmit: (request: OrderRequest) => void;
}

export function CheckoutForm({ phones, plans, submitting, onSubmit }: CheckoutFormProps) {
  const [sku, setSku] = useState(phones[0]?.sku ?? "");
  const [planId, setPlanId] = useState(plans[0]?.id ?? "");
  const [quantity, setQuantity] = useState(1);
  const id = useId();

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSubmit({ sku, planId, quantity });
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor={`${id}-phone`}>Phone</label>
        <select id={`${id}-phone`} name="sku" value={sku} onChange={(event) => setSku(event.target.value)}>
          {phones.map((phone) => (
            <option key={phone.sku} value={phone.sku}>
              {phone.name} {phone.storageGb}GB
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor={`${id}-plan`}>Plan</label>
        <select id={`${id}-plan`} name="planId" value={planId} onChange={(event) => setPlanId(event.target.value)}>
          {plans.map((plan) => (
            <option key={plan.id} value={plan.id}>
              {plan.name} ({formatCents(plan.monthlyCents)}/mo)
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor={`${id}-quantity`}>Quantity</label>
        <input
          id={`${id}-quantity`}
          name="quantity"
          type="number"
          min={1}
          value={quantity}
          onChange={(event) => setQuantity(Number(event.target.value))}
        />
      </div>
      <button type="submit" disabled={submitting}>
        {submitting ? "Placing order..." : "Place order"}
      </button>
    </form>
  );
}
