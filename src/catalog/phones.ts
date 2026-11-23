import { NotFoundError } from "../shared/errors";

export interface Phone {
  sku: string;
  name: string;
  brand: "GOAT";
  storageGb: number;
  priceCents: number;
  supports5g: boolean;
  esimCapable: boolean;
}

const phones: Phone[] = [
  {
    sku: "GOAT-X1-128",
    name: "GOAT X1",
    brand: "GOAT",
    storageGb: 128,
    priceCents: 79900,
    supports5g: true,
    esimCapable: true,
  },
  {
    sku: "GOAT-X1-256",
    name: "GOAT X1",
    brand: "GOAT",
    storageGb: 256,
    priceCents: 89900,
    supports5g: true,
    esimCapable: true,
  },
  {
    sku: "GOAT-LITE-64",
    name: "GOAT Lite",
    brand: "GOAT",
    storageGb: 64,
    priceCents: 34900,
    supports5g: false,
    esimCapable: false,
  },
  {
    sku: "GOAT-FOLD-512",
    name: "GOAT Fold",
    brand: "GOAT",
    storageGb: 512,
    priceCents: 159900,
    supports5g: true,
    esimCapable: true,
  },
];

export function listPhones(): Phone[] {
  return phones.map((phone) => ({ ...phone }));
}

export function getPhone(sku: string): Phone {
  const phone = phones.find((p) => p.sku === sku);
  if (!phone) {
    throw new NotFoundError(`Phone ${sku} not found`);
  }
  return { ...phone };
}
