import { render, screen } from "@testing-library/react";
import type { Phone } from "../types";
import { PhoneCard } from "./PhoneCard";

const phone: Phone = {
  sku: "GOAT-X1-128",
  name: "GOAT X1",
  storageGb: 128,
  priceCents: 79900,
  supports5g: true,
  esimCapable: true,
  inStock: 12,
};

describe("PhoneCard", () => {
  it("shows name, features, price, and stock", () => {
    render(<PhoneCard phone={phone} />);
    expect(screen.getByRole("heading", { name: "GOAT X1" })).toBeInTheDocument();
    expect(screen.getByText("128GB | 5G | eSIM")).toBeInTheDocument();
    expect(screen.getByText("$799.00")).toBeInTheDocument();
    expect(screen.getByText("12 in stock")).toBeInTheDocument();
  });

  it("marks a phone with no stock as out of stock", () => {
    render(<PhoneCard phone={{ ...phone, inStock: 0, supports5g: false, esimCapable: false }} />);
    expect(screen.getByText("128GB")).toBeInTheDocument();
    expect(screen.getByText("Out of stock")).toBeInTheDocument();
  });
});
