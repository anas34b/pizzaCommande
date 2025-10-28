import { describe, it, expect } from "vitest";
import { Pizza } from "../js/Pizza.js";

describe("Pizza", () => {
  it("crée une pizza avec name et price", () => {
    const p = new Pizza("Margherita", 10);
    expect(p.name).toBe("Margherita");
    expect(p.price).toBe(10);
  });
});
