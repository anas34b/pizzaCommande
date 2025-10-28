import { Price } from "./Price.js";
import { Pizza } from "./Pizza.js";

export class Order {
  constructor(pizzas = []) {
    this.pizzas = pizzas;
  }

  addPizza(pizza) {
    if (!(pizza instanceof Pizza)) {
      throw new Error("addPizza attend une instance de Pizza");
    }
    this.pizzas.push(pizza);
  }

  price() {
    return new Price(this.pizzas);
  }
}
