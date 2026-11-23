import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { Phone, Plan } from "../types";
import { CheckoutForm } from "./CheckoutForm";

const phones: Phone[] = [
  { sku: "GOAT-X1-128", name: "GOAT X1", storageGb: 128, priceCents: 79900, supports5g: true, esimCapable: true, inStock: 5 },
  { sku: "GOAT-LITE-64", name: "GOAT Lite", storageGb: 64, priceCents: 34900, supports5g: false, esimCapable: false, inStock: 5 },
];
const plans: Plan[] = [
  { id: "goat-basic", name: "GOAT Basic", monthlyCents: 2500, dataGb: 5, requires5g: false },
  { id: "goat-plus", name: "GOAT Plus", monthlyCents: 4500, dataGb: 50, requires5g: false },
];

describe("CheckoutForm", () => {
  it("submits the selected phone, plan, and quantity", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<CheckoutForm phones={phones} plans={plans} submitting={false} onSubmit={onSubmit} />);

    await user.selectOptions(screen.getByLabelText("Phone"), "GOAT-LITE-64");
    await user.selectOptions(screen.getByLabelText("Plan"), "goat-plus");
    await user.clear(screen.getByLabelText("Quantity"));
    await user.type(screen.getByLabelText("Quantity"), "2");
    await user.click(screen.getByRole("button", { name: "Place order" }));

    expect(onSubmit).toHaveBeenCalledWith({ sku: "GOAT-LITE-64", planId: "goat-plus", quantity: 2 });
  });

  it("disables the button while an order is being placed", () => {
    render(<CheckoutForm phones={phones} plans={plans} submitting onSubmit={vi.fn()} />);
    expect(screen.getByRole("button", { name: "Placing order..." })).toBeDisabled();
  });
});
