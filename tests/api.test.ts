import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import { createApp } from "../src/app";
import { resetInventory } from "../src/inventory/inventory";
import { resetOrders } from "../src/orders/orders";

describe("GOAT API", () => {
  const app = createApp();

  beforeEach(() => {
    resetInventory();
    resetOrders();
  });

  it("reports health", async () => {
    const response = await request(app).get("/api/health");
    expect(response.body).toEqual({ status: "ok", company: "GOAT" });
  });

  it("lists phones with stock", async () => {
    const response = await request(app).get("/api/phones");
    expect(response.status).toBe(200);
    expect(response.body[0]).toHaveProperty("inStock");
  });

  it("places an order", async () => {
    const response = await request(app)
      .post("/api/orders")
      .send({ customerId: "c-9", planId: "goat-basic", items: [{ sku: "GOAT-LITE-64", quantity: 1 }] });
    expect(response.status).toBe(201);
    expect(response.body.id).toMatch(/^GOAT-/);
  });

  it("returns 404 for an unknown order", async () => {
    const response = await request(app).get("/api/orders/GOAT-1");
    expect(response.status).toBe(404);
  });

  it("serves the storefront from the static directory", async () => {
    const staticDir = mkdtempSync(path.join(os.tmpdir(), "goat-web-"));
    writeFileSync(path.join(staticDir, "index.html"), "<title>GOAT Store</title>");
    try {
      const response = await request(createApp({ staticDir })).get("/");
      expect(response.text).toContain("GOAT Store");
    } finally {
      rmSync(staticDir, { recursive: true, force: true });
    }
  });
});
