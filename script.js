const productsContainer = document.getElementById("products");
const cartBtn = document.getElementById("cartBtn");
const cartModal = document.getElementById("cartModal");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");

let products = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

fetch("products.json")
  .then(response => response.json())
  .then(data => {
    products = data;
    displayProducts(products);
    updateCart();
  })
  .catch(error => {
    console.error("Error loading products:", error);
  });

function displayProducts(items) {
  productsContainer.innerHTML = "";

  items.forEach(product => {
    productsContainer.innerHTML += `
      <div class="product">
        <img src="${product.image}" alt="${product.name}">
        <h2>${product.name}</h2>
        <p>${product.description}</p>
        <p class="price">$${product.price.toFixed(2)}</p>
        <button onclick="addToCart(${product.id})">Add To Cart</button>
      </div>
    `;
  });
}

function addToCart(id) {
  const product = products.find(item => item.id === id);

  if (!product) return;

  const existingItem = cart.find(item => item.id === id);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  saveCart();
  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  updateCart();
}

function updateCart() {
  cartItems.innerHTML = "";

  let total = 0;
  let itemCount = 0;

  cart.forEach(item => {
    const subtotal = item.price * item.quantity;

    total += subtotal;
    itemCount += item.quantity;

    cartItems.innerHTML += `
      <div class="cart-item">
        <span>${item.name} x ${item.quantity}</span>
        <span>$${subtotal.toFixed(2)}</span>
        <button onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    `;
  });

  cartCount.textContent = itemCount;
  cartTotal.textContent = total.toFixed(2);
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

cartBtn.addEventListener("click", () => {
  cartModal.style.display = "block";
});

closeCart.addEventListener("click", () => {
  cartModal.style.display = "none";
});

window.addEventListener("click", event => {
  if (event.target === cartModal) {
    cartModal.style.display = "none";
  }
});

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  window.location.href = "checkout.html";
});

window.addToCart = addToCart;
window.removeFromCart = removeFromCart;