// NEW: js/CustomPizza.js
import { Pizza } from "./Pizza.js";

export class CustomPizza extends Pizza {
  constructor(baseName, basePrice, ingredients = []) {
    super(baseName, basePrice);
    this.ingredients = ingredients; // array of Ingredient
  }

  // On calcule le prix en fonction des ingrédients sélectionnés
  get price() {
    const extra = this.ingredients.reduce((s, ing) => s + ing.price, 0);
    return super.price + extra;
  }

  // Pour affichage
  get label() {
    if (!this.ingredients?.length) return `${this.name} (base)`;
    const list = this.ingredients.map((i) => i.name).join(", ");
    return `${this.name} (${list})`;
  }
}
