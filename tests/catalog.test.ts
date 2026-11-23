import { describe, expect, it } from "vitest";
import { getPhone, listPhones } from "../src/catalog/phones";
import { getPlan, isCompatible, listPlans } from "../src/plans/plans";

describe("catalog and plans", () => {
  it("lists every GOAT phone", () => {
    expect(listPhones().map((phone) => phone.sku)).toContain("GOAT-FOLD-512");
  });

  it("throws for an unknown phone", () => {
    expect(() => getPhone("NOPE")).toThrow(/not found/);
  });

  it("offers three plans", () => {
    expect(listPlans()).toHaveLength(3);
  });

  it("matches 5G plans to 5G phones only", () => {
    const unlimited = getPlan("goat-unlimited");
    expect(isCompatible(getPhone("GOAT-X1-128"), unlimited)).toBe(true);
    expect(isCompatible(getPhone("GOAT-LITE-64"), unlimited)).toBe(false);
  });
});
