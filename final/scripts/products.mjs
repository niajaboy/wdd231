import { loadProducts } from "./product-data.mjs";

const navButton = document.querySelector("#nav-button");
const navigation = document.querySelector("#primary-nav");
if (navButton && navigation) {
  navButton.addEventListener("click", () => {
    const isOpen = navButton.classList.toggle("show");
    navigation.classList.toggle("open", isOpen);
    navButton.setAttribute("aria-expanded", isOpen);
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const productGrid = document.querySelector("#product-grid");
const productSearch = document.querySelector("#product-search");
const categoryFilter = document.querySelector("#category-filter");
const productCount = document.querySelector("#product-count");
const catalogMessage = document.querySelector("#catalog-message");
const productDialog = document.querySelector("#product-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogContent = document.querySelector("#dialog-content");
const dialogClose = document.querySelector("#dialog-close");
const saveProductButton = document.querySelector("#save-product");

let allProducts = [];
let selectedProduct = null;
let favourites = JSON.parse(localStorage.getItem("brightgrid-favourites") || "[]");




function showProducts(products) {
  productGrid.innerHTML = "";

  if (products.length === 0) {
    productGrid.innerHTML = "<p>No products match your search. Try another word or category.</p>";
    productCount.textContent = "0 products found";
    return;
  }

  productCount.textContent = `${products.length} products found`;

  products.forEach((product) => {
    const isSaved = favourites.includes(product.id);
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-art"><img src="${product.image}"
     alt="${product.name}"
     loading="lazy"><small>${product.category}</small></div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-meta">
          <div><small>Power / capacity</small><strong>${product.power}</strong></div>
          <div><small>Estimated price</small><strong>${product.price}</strong></div>
          <div><small>Best for</small><strong>${product.bestFor}</strong></div>
          <div><small>Warranty</small><strong>${product.warranty}</strong></div>
        </div>
        <div class="product-actions">
          <button class="details-button" type="button" data-id="${product.id}">View details</button>
          <button class="save-button" type="button" data-save="${product.id}">${isSaved ? "★ Saved" : "☆ Save"}</button>
        </div>
      </div>`;
    productGrid.appendChild(card);
  });
}

function filterProducts() {
  const searchTerm = productSearch.value.toLowerCase().trim();
  const category = categoryFilter.value;
  const filtered = allProducts.filter((product) => {
    const matchesSearch = `${product.name} ${product.category} ${product.description} ${product.bestFor}`.toLowerCase().includes(searchTerm);
    const matchesCategory = category === "All" || product.category === category;
    return matchesSearch && matchesCategory;
  });
  showProducts(filtered);
}

function updateFavourites(productId) {
  if (favourites.includes(productId)) {
    favourites = favourites.filter((id) => id !== productId);
    catalogMessage.textContent = "Product removed from your favourites.";
  } else {
    favourites.push(productId);
    catalogMessage.textContent = "Product saved to your favourites on this device.";
  }
  localStorage.setItem("brightgrid-favourites", JSON.stringify(favourites));
  filterProducts();
  if (selectedProduct && selectedProduct.id === productId) updateDialogSaveButton();
}

function updateDialogSaveButton() {
  if (!selectedProduct) return;
  saveProductButton.textContent = favourites.includes(selectedProduct.id) ? "★ Saved to favourites" : "☆ Save to favourites";
}

function openProduct(productId) {
  selectedProduct = allProducts.find((product) => product.id === productId);
  if (!selectedProduct) return;

  dialogTitle.textContent = selectedProduct.name;
  dialogContent.innerHTML = `
    <div class="dialog-details">
      <p><strong>Category:</strong> ${selectedProduct.category}</p>
      <p><strong>Power / capacity:</strong> ${selectedProduct.power}</p>
      <p><strong>Estimated price:</strong> ${selectedProduct.price}</p>
      <p><strong>Warranty:</strong> ${selectedProduct.warranty}</p>
      <p><strong>Best for:</strong> ${selectedProduct.bestFor}</p>
      <p><strong>Description:</strong> ${selectedProduct.description}</p>
    </div>`;
  updateDialogSaveButton();
  productDialog.showModal();
}

productGrid.addEventListener("click", (event) => {
  const detailsButton = event.target.closest("[data-id]");
  const saveButton = event.target.closest("[data-save]");
  if (detailsButton) openProduct(Number(detailsButton.dataset.id));
  if (saveButton) updateFavourites(Number(saveButton.dataset.save));
});

productSearch.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);
dialogClose.addEventListener("click", () => productDialog.close());
saveProductButton.addEventListener("click", () => {
  if (selectedProduct) updateFavourites(selectedProduct.id);
});
productDialog.addEventListener("click", (event) => {
  if (event.target === productDialog) productDialog.close();
});

try {
  allProducts = await loadProducts();
  showProducts(allProducts);
} catch (error) {
  productGrid.innerHTML = "<p>Sorry, the product catalogue could not be loaded. Please refresh the page and try again.</p>";
  productCount.textContent = "Products unavailable";
  console.error("Could not load products:", error);
}
