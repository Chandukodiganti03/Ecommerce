let cart = [];

function loadProducts() {
  fetch("http://localhost:5000/api/products")
    .then(res => res.json())
    .then(data => {
      const container = document.getElementById("products");
      data.forEach(product => {
        const div = document.createElement("div");
        div.className = "product";
        div.innerHTML = `
          <img src="../${product.image}" />
          <h4>${product.name}</h4>
          <p>₹${product.price}</p>
          <button onclick='addToCart(${JSON.stringify(product)})'>Add to Cart</button>
          <button onclick='removeFromCart(${product.id})'>Remove</button>
        `;
        container.appendChild(div);
      });
    });
}

function addToCart(product) {
  cart.push(product);
  updateCartCount();
}

function removeFromCart(id) {
  cart = cart.filter(p => p.id !== id);
  updateCartCount();
}

function updateCartCount() {
  document.getElementById("cart-count").innerText = "Cart: " + cart.length;
}

window.onload = loadProducts;
