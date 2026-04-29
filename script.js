const filter = document.getElementById("categoryFilter");
const search = document.getElementById("searchInput");
const products = document.querySelectorAll(".product");

// CART
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateProducts() {
  const category = filter.value;
  const searchText = search.value.toLowerCase();

  products.forEach(product => {
    const productName = product.dataset.name;

    const matchCategory = category === "all" || product.dataset.category === category;
    const matchSearch = productName.includes(searchText);

    product.style.display = (matchCategory && matchSearch) ? "block" : "none";
  });
}

// 🔥 Category buttons
function setCategory(cat) {
  filter.value = cat;
  updateProducts();
}

// 🔥 Add to cart
function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartUI();
}

// 🔥 Update cart UI
function updateCartUI() {
  document.getElementById("cartCount").innerText = cart.length;

  const cartItems = document.getElementById("cartItems");
  cartItems.innerHTML = "";

  cart.forEach(item => {
    cartItems.innerHTML += `<p>${item.name} - ₹${item.price}</p>`;
  });
}

// 🔥 Clear cart
function clearCart() {
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartUI();
}

// Init
updateCartUI();

filter.addEventListener("change", updateProducts);
search.addEventListener("input", updateProducts);