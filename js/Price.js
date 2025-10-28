// Classe Price : calcule les totaux et la livraison
export class Price {
  constructor(pizzas) {
    this.pizzas = pizzas;
  }

  get total() {
    return this.pizzas.reduce((sum, pizza) => sum + pizza.price, 0);
  }

  get deliveryFee() {
    return this.total >= 30 ? 0 : 5;
  }

  get grandTotal() {
    return this.total + this.deliveryFee;
  }
}
