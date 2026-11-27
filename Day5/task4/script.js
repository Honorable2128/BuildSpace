const products = [
  { name: "Laptop", price: 850000 },
  { name: "Mouse", price: 15000 },
  { name: "Keyboard", price: 30000 },
];

let cart = [];
const productsEl = document.querySelector("#products");
const cartItemsEl = document.querySelector("#cart-items");
const cartCountEl = document.querySelector("#cart-count");
const cartTotalEl = document.querySelector("#cart-total");

function formatPrice(amount) {
  return `₦${amount.toLocaleString()}`;
}

function addToCart(product) {
  const existing = cart.find((item) => item.name === product.name);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ name: product.name, price: product.price, quantity: 1 });
  }
  renderCart();
}

function increaseQuantity(name) {
  const item = cart.find((item) => item.name === name);
  item.quantity++;
  renderCart();
}
function decreaseQuantity(name) {
  const item = cart.find((item) => item.name === name);
  item.quantity--;
  if (item.quantity === 0) {
    removeFromCart(name);
    return;
  }
  renderCart();
}

function removeFromCart(name) {
  cart = cart.filter((item) => item.name !== name);
  renderCart();
}

function renderProducts() {
  products.forEach(function (product) {
    const card = document.createElement("div");
    card.className = "product-card";

    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.textContent = formatPrice(product.price);

    const button = document.createElement("button");
    button.textContent = "Add to Cart";

    button.addEventListener("click", () => addToCart(product));

    card.append(name, price, button);
    productsEl.append(card);
  });
}

function createButton(label, onClick) {
  const button = document.createElement("button");
  button.textContent = label;
  button.addEventListener("click", onClick);
  return button;
}

function renderCart() {
  cartItemsEl.innerHTML = ""; 

  if (cart.length === 0) {
    cartItemsEl.textContent = "Your cart is empty.";
  }

  cart.forEach(function (item) {
    const row = document.createElement("div");
    row.className = "cart-row";

    const info = document.createElement("span");
    info.textContent = `${item.name} (${formatPrice(item.price)}) x ${item.quantity}`;

    row.append(
      info,
      createButton("-", () => decreaseQuantity(item.name)),
      createButton("+", () => increaseQuantity(item.name)),
      createButton("Remove", () => removeFromCart(item.name)),
    );
    cartItemsEl.append(row);
  });

  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  cartCountEl.textContent = count;
  cartTotalEl.textContent = formatPrice(total);
}

renderProducts();
renderCart();
