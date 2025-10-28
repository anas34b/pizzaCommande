// tests/customPizza.test.js
import { describe, it, expect } from "vitest";
import { Ingredient } from "../js/Ingredient.js";
import { CustomPizza } from "../js/CustomPizza.js";
import { Order } from "../js/Order.js";
import { Pizza } from "../js/Pizza.js"; // <-- AJOUT

describe("CustomPizza", () => {
  it("fonctionne dans Order/Price pour la livraison", () => {
    const order = new Order([
      new CustomPizza("Personnalisée", 8, [
        new Ingredient("Mozzarella", 2),
        new Ingredient("Champignons", 1.5),
        new Ingredient("Jambon", 2.5),
        new Ingredient("Olives", 1),
      ]),
    ]);
    // prix custom = 8 + (2 + 1.5 + 2.5 + 1) = 15
    order.addPizza(new Pizza("Regina", 22)); // <-- utiliser la classe Pizza
    expect(order.price().deliveryFee).toBe(0); // total = 37 => livraison 0
  });
});
