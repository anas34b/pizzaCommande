// EXISTANT
import { Pizza } from "./Pizza.js";
import { Order } from "./Order.js";

// NEW: imports pour la pizza personnalisée (si tu les as)
import { Ingredient } from "./Ingredient.js";
import { CustomPizza } from "./CustomPizza.js";

// EXISTANT (ta petite simulation de test)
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

// NEW: zone des commandes passées (container dans index.html)
const ordersEl = document.getElementById("orders");
const placedOrders = []; // stockage en mémoire des commandes ajoutées en bas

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

// NEW: crée un "snapshot" immuable d'une commande pour l'historique
function snapshotOrder(order) {
  const price = order.price();
  return {
    id: Date.now() + Math.random().toString(16).slice(2),
    createdAt: new Date().toLocaleString(),
    items: order.pizzas.map((p) => ({
      label: "ingredients" in p ? p.label : p.name,
      price: p.price,
    })),
    totals: {
      total: price.total,
      delivery: price.deliveryFee,
      grand: price.grandTotal,
    },
  };
}

// NEW: rendu des commandes passées (cartes en bas)
function renderPlacedOrders() {
  if (!ordersEl) return;
  ordersEl.innerHTML = "";

  placedOrders.forEach((o) => {
    const card = document.createElement("div");
    card.className = "order-card";

    const header = document.createElement("div");
    header.className = "order-header";
    header.innerHTML = `
      <span>Commande #${o.id.slice(-6)}</span>
      <span class="pill">${o.createdAt}</span>
    `;

    const ul = document.createElement("ul");
    ul.className = "order-lines";
    o.items.forEach((it) => {
      const li = document.createElement("li");
      li.textContent = `${it.label} — ${it.price}€`;
      ul.appendChild(li);
    });

    const totals = document.createElement("div");
    totals.className = "order-totals";
    totals.innerHTML = `
      <span class="pill">Total: ${o.totals.total}€</span>
      <span class="pill">Livraison: ${o.totals.delivery}€</span>
      <span class="pill"><strong>À payer: ${o.totals.grand}€</strong></span>
    `;

    const actions = document.createElement("div");
    const cancelBtn = document.createElement("button");
    cancelBtn.className = "btn-cancel";
    cancelBtn.textContent = "Annuler la commande";
    cancelBtn.addEventListener("click", () => {
      const idx = placedOrders.findIndex((x) => x.id === o.id);
      if (idx >= 0) {
        placedOrders.splice(idx, 1);
        renderPlacedOrders();
      }
    });
    actions.appendChild(cancelBtn);

    card.appendChild(header);
    card.appendChild(ul);
    card.appendChild(totals);
    card.appendChild(actions);

    ordersEl.appendChild(card);
  });
}

// EXISTANT (action "Commander")
// -> on ajoute maintenant: créer une carte en bas + vider le panier
document.getElementById("checkout").addEventListener("click", () => {
  if (myOrder.pizzas.length === 0) {
    alert("Votre panier est vide.");
    return;
  }

  // NEW: ajouter l'entrée dans l'historique
  const snap = snapshotOrder(myOrder);
  placedOrders.push(snap);
  renderPlacedOrders();

  // vider le panier courant
  myOrder.pizzas.length = 0;
  renderOrder();

  // feedback
  alert(`Commande ajoutée ! Total à payer: ${snap.totals.grand} €`);
});

// EXISTANT
window.addPizza = addPizza;

// NEW: monter le builder au chargement
mountCustomBuilder();
