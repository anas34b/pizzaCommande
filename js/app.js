// EXISTANT
import { Pizza } from "./Pizza.js";
import { Order } from "./Order.js";

// NEW: imports pour la pizza personnalisée
import { Ingredient } from "./Ingredient.js";
import { CustomPizza } from "./CustomPizza.js";

// EXISTANT
const order = new Order([new Pizza("Margherita", 10)]);
order.addPizza(new Pizza("Regina", 22));
console.assert(
  order.price().deliveryFee === 0,
  "Erreur: livraison gratuite attendue"
);

// EXISTANT
const myOrder = new Order();
const orderList = document.getElementById("order-list");
const totalEl = document.getElementById("total");
const deliveryEl = document.getElementById("delivery");

// NEW: catalogue d’ingrédients proposés dans l’UI
const AVAILABLE_INGREDIENTS = [
  new Ingredient("Mozzarella", 2),
  new Ingredient("Champignons", 1.5),
  new Ingredient("Jambon", 2.5),
  new Ingredient("Olives", 1),
  new Ingredient("Anchois", 2),
  new Ingredient("Oignons", 0.8),
  new Ingredient("Poivrons", 1),
  new Ingredient("Basilic", 0.5),
];

// EXISTANT
function addPizza(name, price) {
  const pizza = new Pizza(name, price);
  myOrder.addPizza(pizza);
  renderOrder();
}

// NEW: construit la section builder en HTML (checklist ingrédients)
function mountCustomBuilder() {
  const mount = document.getElementById("custom-builder");
  if (!mount) return;

  // Liste des cases à cocher
  const ul = document.createElement("ul");
  ul.id = "ingredients-list";
  ul.className = "ingredients";

  AVAILABLE_INGREDIENTS.forEach((ing, idx) => {
    const li = document.createElement("li");
    const id = `ing-${idx}`;
    li.innerHTML = `
      <label for="${id}">
        <input type="checkbox" id="${id}" data-name="${ing.name}" data-price="${ing.price}">
        ${ing.name} (+${ing.price}€)
      </label>
    `;
    ul.appendChild(li);
  });

  // Bouton ajout pizza personnalisée
  const btn = document.createElement("button");
  btn.id = "add-custom";
  btn.textContent = "Ajouter pizza personnalisée";
  btn.addEventListener("click", addCustomPizzaFromUI);

  mount.appendChild(ul);
  mount.appendChild(btn);
}

// NEW: créer une CustomPizza depuis les cases cochées
function addCustomPizzaFromUI() {
  const checks = [
    ...document.querySelectorAll(
      '#ingredients-list input[type="checkbox"]:checked'
    ),
  ];
  const selected = checks.map(
    (c) => new Ingredient(c.dataset.name, Number(c.dataset.price))
  );

  // baseName + basePrice (tu peux changer la base si tu veux)
  const baseName = "Personnalisée";
  const basePrice = 8;

  const cp = new CustomPizza(baseName, basePrice, selected);
  myOrder.addPizza(cp);
  renderOrder();

  // reset des cases
  checks.forEach((c) => (c.checked = false));
}

// EXISTANT (on montre les ingrédients si c’est une CustomPizza)
function renderOrder() {
  orderList.innerHTML = "";
  myOrder.pizzas.forEach((p) => {
    const li = document.createElement("li");

    // Affichage enrichi si pizza personnalisée
    if ("ingredients" in p) {
      li.textContent = `${p.label} — ${p.price}€`;
    } else {
      li.textContent = `${p.name} — ${p.price}€`;
    }

    // petit bouton supprimer (optionnel)
    const remove = document.createElement("button");
    remove.textContent = "🗑️";
    remove.title = "Supprimer";
    remove.className = "remove";
    remove.addEventListener("click", () => {
      const idx = myOrder.pizzas.indexOf(p);
      if (idx >= 0) myOrder.pizzas.splice(idx, 1);
      renderOrder();
    });
    li.appendChild(remove);

    orderList.appendChild(li);
  });

  const price = myOrder.price();
  totalEl.textContent = `Total : ${price.total} €`;
  deliveryEl.textContent = `Frais de livraison : ${price.deliveryFee} €`;
}

// EXISTANT
document.getElementById("checkout").addEventListener("click", () => {
  const price = myOrder.price();
  alert(`Merci pour votre commande ! Total à payer : ${price.grandTotal} €`);
});

// EXISTANT
window.addPizza = addPizza;

// NEW: monter le builder au chargement
mountCustomBuilder();
