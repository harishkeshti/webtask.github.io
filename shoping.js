const productData = {
    men: <div>
    <img src="images/tic.avif"/>
    
  </div>

}

let cart = [];

function showCategory(category) {
  const productSection = document.getElementById("products");
  productSection.innerHTML = "";

  productsData[category].forEach((item, index) => {
    productSection.innerHTML += `
      <div class="product-card">
        <img src="${item.img}" alt="">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
        <button onclick="addToCart('${category}', ${index})">Add to Cart</button>
      </div>
    `;
  });
}

function addToCart(category, index) {
  cart.push(productsData[category][index]);
  document.getElementById("cart-count").innerText = cart.length;
}

function openCart() {
  document.getElementById("cart-modal").style.display = "flex";
  updateCartDisplay();
}

function closeCart() {
  document.getElementById("cart-modal").style.display = "none";
}

function updateCartDisplay() {
  let list = document.getElementById("cart-items");
  let total = 0;

  list.innerHTML = "";
  cart.forEach((item, i) => {
    total += item.price;
    list.innerHTML += `
      <li>
        ${item.name} - ₹${item.price} 
        <button onclick="removeItem(${i})">❌</button>
      </li>
    `;
  });

  document.getElementById("total-price").innerText = total;
}

function removeItem(index) {
  cart.splice(index, 1);
  document.getElementById("cart-count").innerText = cart.length;
  updateCartDisplay();
}

// Load default
showCategory("men");