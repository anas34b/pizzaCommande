import { describe, it, expect } from "vitest";
import { Price } from "../js/Price.js";
import { Pizza } from "../js/Pizza.js";

describe("Price", () => {
  it("calcule total / deliveryFee / grandTotal (>= 30 gratuit)", () => {
    const price = new Price([
      new Pizza("Margherita", 10),
      new Pizza("Regina", 22),
    ]);
    expect(price.total).toBe(32);
    expect(price.deliveryFee).toBe(0);
    expect(price.grandTotal).toBe(32);
  });

  it("ajoute 5€ si total < 30", () => {
    const price = new Price([new Pizza("4 Fromages", 15)]);
    expect(price.total).toBe(15);
    expect(price.deliveryFee).toBe(5);
    expect(price.grandTotal).toBe(20);
  });
});
