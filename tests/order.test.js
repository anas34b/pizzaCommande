import { describe, it, expect } from "vitest";
import { Order } from "../js/Order.js";
import { Pizza } from "../js/Pizza.js";

describe("Order", () => {
  it("addPizza ajoute une Pizza", () => {
    const order = new Order();
    order.addPizza(new Pizza("Regina", 22));
    expect(order.pizzas).toHaveLength(1);
    expect(order.pizzas[0].name).toBe("Regina");
  });

  it("rejette un objet non-Pizza", () => {
    const order = new Order();
    expect(() => order.addPizza({ name: "fake", price: 9 })).toThrow();
  });

  it("integration: livraison gratuite à 30€+", () => {
    const order = new Order([new Pizza("Margherita", 10)]);
    order.addPizza(new Pizza("Regina", 22));
    expect(order.price().deliveryFee).toBe(0);
  });
});
