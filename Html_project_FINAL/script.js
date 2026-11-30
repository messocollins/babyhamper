const products = [
  {
    id: "onesie",
    name: "Cloud-soft onesie",
    description: "A gentle everyday essential.",
    price: 1899,
    image: "images/onesie.jpg",
    background: "#f4ded8"
  },
  {
    id: "blanket",
    name: "Cosy knit blanket",
    description: "Snuggly comfort for nap time.",
    price: 2899,
    image: "images/blanket.jpg",
    background: "#e8e5d8"
  },
  {
    id: "booties",
    name: "Tiny booties",
    description: "Little toes, extra cosy.",
    price: 1399,
    image: "images/booties.jpg",
    background: "#e3e9df"
  },
  {
    id: "toy",
    name: "Cuddly teddy",
    description: "A soft friend for the journey.",
    price: 1599,
    image: "images/teddy.jpg",
    background: "#f1e2ce"
  },
  {
    id: "bib",
    name: "Sage cotton bib",
    description: "A sweet and useful extra.",
    price: 999,
    image: "images/bib.jpg",
    background: "#e2eae1"
  },
  {
    id: "rattle",
    name: "Woodland rattle",
    description: "A little keepsake to treasure.",
    price: 1199,
    image: "images/rattle.jpg",
    background: "#f3e5df"
  }
];

const wrapOptions = {
  classic: { name: "Classic kraft wrap", price: 0 },
  sage: { name: "Sage green wrap", price: 349 },
  pink: { name: "Blush pink wrap", price: 349 }
};

const wrapSelect = document.getElementById("wrapChoice");

const state = {
  items: {
    onesie: 1,
    blanket: 1
  },
  babyName: "",
  giftMessage: "",
  wrap: "classic"
};

const productGrid = document.getElementById("productGrid");
const selectedItems = document.getElementById("selectedItems");
const miniItems = document.getElementById("miniItems");
const babyNameInput = document.getElementById("babyName");
const giftMessageInput = document.getElementById("giftMessage");
const messageCount = document.getElementById("messageCount");
const previewName = document.getElementById("previewName");
const itemsTotal = document.getElementById("itemsTotal");
const wrapTotal = document.getElementById("wrapTotal");
const grandTotal = document.getElementById("grandTotal");
const addToCartButton = document.getElementById("addToCart");
const cartCount = document.getElementById("cartCount");
const toast = document.getElementById("toast");

function formatPrice(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
}

function getWrap() {
  return wrapOptions[wrapSelect.value] || wrapOptions.classic;
}

function renderProducts() {
  productGrid.innerHTML = products.map((product) => {
    const quantity = state.items[product.id] || 0;
    const isSelected = quantity > 0;

    return `
      <article class="product-card ${isSelected ? "is-selected" : ""}">
        <div class="product-emoji" style="--product-bg: ${product.background}">
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
        </div>
        <div class="product-info">
          <h4>${product.name}</h4>
          <p>${product.description}</p>
          <div class="product-bottom">
            <span class="product-price">${formatPrice(product.price)}</span>
            <button
              class="add-item-button"
              type="button"
              data-product-id="${product.id}"
              aria-label="${isSelected ? "Remove" : "Add"} ${product.name} ${isSelected ? "from" : "to"} hamper"
            >
              ${isSelected ? "✓ Added" : "+ Add"}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function renderSelectedItems() {
  const chosenProducts = products.filter((product) => state.items[product.id] > 0);

  if (chosenProducts.length === 0) {
    selectedItems.innerHTML =
      '<p class="empty-message">Your hamper is waiting for its first treat.</p>';
    return;
  }

  selectedItems.innerHTML = `
    <div class="selected-list">
      ${chosenProducts.map((product) => `
        <div class="selected-item">
          <span class="selected-item-name">
            <img class="selected-item-emoji" src="${product.image}" alt="" />
            <span>${product.name}</span>
          </span>
          <span class="quantity-control">
            <button
              type="button"
              data-action="decrease"
              data-product-id="${product.id}"
              aria-label="Decrease ${product.name} quantity"
            >−</button>
            <span>${state.items[product.id]}</span>
            <button
              type="button"
              data-action="increase"
              data-product-id="${product.id}"
              aria-label="Increase ${product.name} quantity"
            >+</button>
          </span>
        </div>
      `).join("")}
    </div>
  `;
}

function renderPreviewItems() {
  const chosenProducts = products.filter((product) => state.items[product.id] > 0);

  if (chosenProducts.length === 0) {
    miniItems.innerHTML = '<span class="empty-basket-icon">＋</span>';
    return;
  }

  const previewProducts = [];
  chosenProducts.forEach((product) => {
    for (let i = 0; i < state.items[product.id]; i += 1) {
      previewProducts.push(product);
    }
  });

  miniItems.innerHTML = previewProducts.slice(0, 4)
    .map((product) => `<span title="${product.name}"><img src="${product.image}" alt="${product.name}" /></span>`)
    .join("");

  if (previewProducts.length > 4) {
    miniItems.innerHTML += `<span title="${previewProducts.length - 4} more items">+</span>`;
  }
}

function renderTotals() {
  const itemSum = products.reduce((sum, product) => {
    return sum + product.price * (state.items[product.id] || 0);
  }, 0);

  const wrap = getWrap();
  const total = itemSum + wrap.price;
  const hasItems = itemSum > 0;

  itemsTotal.textContent = formatPrice(itemSum);
  wrapTotal.textContent = formatPrice(wrap.price);
  grandTotal.textContent = formatPrice(total);
  addToCartButton.disabled = !hasItems;

  previewName.textContent = state.babyName.trim()
    ? `For ${state.babyName.trim()} ♡`
    : "A lovely little gift";
}

function render() {
  renderProducts();
  renderSelectedItems();
  renderPreviewItems();
  renderTotals();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-product-id]");
  if (!button) return;

  const id = button.dataset.productId;

  if (state.items[id]) {
    delete state.items[id];
  } else {
    state.items[id] = 1;
  }

  render();
});

selectedItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const id = button.dataset.productId;
  const action = button.dataset.action;

  if (action === "increase") {
    state.items[id] = (state.items[id] || 0) + 1;
  }

  if (action === "decrease") {
    state.items[id] = (state.items[id] || 0) - 1;
    if (state.items[id] <= 0) {
      delete state.items[id];
    }
  }

  render();
});

document.getElementById("clearButton").addEventListener("click", () => {
  state.items = {};
  render();
});

babyNameInput.addEventListener("input", () => {
  state.babyName = babyNameInput.value;
  renderTotals();
});

giftMessageInput.addEventListener("input", () => {
  state.giftMessage = giftMessageInput.value;
  messageCount.textContent = giftMessageInput.value.length;
});

wrapSelect.addEventListener("change", () => {
  state.wrap = wrapSelect.value;
  renderTotals();
});

document.getElementById("addToCart").addEventListener("click", () => {
  const chosenProducts = products
    .filter((product) => state.items[product.id] > 0)
    .map((product) => ({
      id: product.id,
      name: product.name,
      quantity: state.items[product.id],
      price: product.price
    }));

  if (chosenProducts.length === 0) {
    showToast("Add at least one item to your hamper first.");
    return;
  }

  const cart = JSON.parse(localStorage.getItem("littleSproutCart") || "[]");
  const itemSum = products.reduce((sum, product) => {
    return sum + product.price * (state.items[product.id] || 0);
  }, 0);
  const wrap = getWrap();

  cart.push({
    id: Date.now(),
    babyName: state.babyName.trim(),
    giftMessage: state.giftMessage.trim(),
    wrap: wrap.name,
    items: chosenProducts,
    total: itemSum + wrap.price
  });

  localStorage.setItem("littleSproutCart", JSON.stringify(cart));
  updateCartCount();
  showToast("Your custom hamper has been added to the basket!");
});

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("littleSproutCart") || "[]");
  cartCount.textContent = cart.length;
}

document.getElementById("cartButton").addEventListener("click", () => {
  const cart = JSON.parse(localStorage.getItem("littleSproutCart") || "[]");

  if (cart.length === 0) {
    showToast("Your basket is empty for now.");
    return;
  }

  const total = cart.reduce((sum, hamper) => sum + hamper.total, 0);
  showToast(`${cart.length} hamper${cart.length === 1 ? "" : "s"} in your basket · ${formatPrice(total)} total`);
});

updateCartCount();
render();
