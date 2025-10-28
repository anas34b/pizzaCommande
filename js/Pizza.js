// Pizza.js — remplacement complet
export class Pizza {
  constructor(name, price) {
    this.name = name;
    this._price = price; // <-- on stocke en interne
  }

  get price() {
    return this._price; // <-- lecture via getter
  }
}
