let products = [];
let cart = [];
let orders = [];

function showSection(name) {
  ["shop", "cart", "orders", "seller"].forEach((s) => {
    document.getElementById(s + "Section").style.display = s === name ? "block" : "none";
  });
}

async function fetchAll() {
  const [pRes, cRes, oRes] = await Promise.all([
    fetch("/api/products"),
    fetch("/api/cart"),
    fetch("/api/orders")
  ]);
  products = await pRes.json();
  cart = await cRes.json();
  orders = await oRes.json();
  render();
}

function render() {
  const count = cart.reduce((sum, i) => sum + i.quantity, 0);
  document.getElementById("cartCount").textContent = count;

  const grid = document.getElementById("productGrid");
  grid.innerHTML = "";
  products.forEach((p) => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `<h3>${p.name}</h3><p>${p.description}</p><p><strong>$${p.price}</strong></p>`;
    const btn = document.createElement("button");
    btn.textContent = "Add to Cart";
    btn.onclick = async () => {
      await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: p.id })
      });
      fetchAll();
    };
    div.appendChild(btn);
    grid.appendChild(div);
  });

  const cartItems = document.getElementById("cartItems");
  const checkoutBox = document.getElementById("checkoutBox");
  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
    checkoutBox.style.display = "none";
  } else {
    checkoutBox.style.display = "block";
    let total = 0;
    cartItems.innerHTML = "";
    cart.forEach((item) => {
      total += item.price * item.quantity;
      const row = document.createElement("div");
      row.style.display = "flex";
      row.style.justifyContent = "space-between";
      row.style.marginBottom = "8px";
      row.innerHTML = `<span>${item.name} x ${item.quantity} ($${item.price * item.quantity})</span>`;
      const rmBtn = document.createElement("button");
      rmBtn.textContent = "Remove";
      rmBtn.onclick = async () => {
        await fetch("/api/cart/" + item.id, { method: "DELETE" });
        fetchAll();
      };
      row.appendChild(rmBtn);
      cartItems.appendChild(row);
    });
    const totalEl = document.createElement("h3");
    totalEl.textContent = "Total: $" + total;
    cartItems.appendChild(totalEl);
  }

  const ordersList = document.getElementById("ordersList");
  if (orders.length === 0) {
    ordersList.innerHTML = "<p>No orders yet.</p>";
  } else {
    ordersList.innerHTML = orders
      .map((o) => `
        <div class="box">
          <h3>Order #${o.id} - ${o.status}</h3>
          <p>${o.customerName} (Card **** ${o.cardLast4}) | ${o.date}</p>
          <ul>${o.items.map((i) => `<li>${i.name} x ${i.quantity} - $${i.price * i.quantity}</li>`).join("")}</ul>
          <strong>Total Paid: $${o.total}</strong>
        </div>
      `)
      .join("");
  }

  const sellerProducts = document.getElementById("sellerProducts");
  sellerProducts.innerHTML = "";
  products.forEach((p) => {
    const div = document.createElement("div");
    div.className = "box";
    div.innerHTML = `<strong>${p.name}</strong> - $${p.price}<p>${p.description}</p>`;
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = () => {
      document.getElementById("editId").value = p.id;
      document.getElementById("pName").value = p.name;
      document.getElementById("pPrice").value = p.price;
      document.getElementById("pDesc").value = p.description;
      document.getElementById("sellerHeading").textContent = "Edit Product";
      document.getElementById("sellerBtn").textContent = "Save Changes";
    };
    div.appendChild(editBtn);
    sellerProducts.appendChild(div);
  });
}

document.getElementById("paymentForm").onsubmit = async (e) => {
  e.preventDefault();
  await fetch("/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      customerName: document.getElementById("customerName").value,
      cardNumber: document.getElementById("cardNumber").value
    })
  });
  e.target.reset();
  await fetchAll();
  showSection("orders");
};

document.getElementById("sellerForm").onsubmit = async (e) => {
  e.preventDefault();
  const editId = document.getElementById("editId").value;
  const payload = JSON.stringify({
    name: document.getElementById("pName").value,
    price: document.getElementById("pPrice").value,
    description: document.getElementById("pDesc").value
  });

  if (editId) {
    await fetch("/api/products/" + editId, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: payload
    });
    document.getElementById("editId").value = "";
    document.getElementById("sellerHeading").textContent = "Add Product";
    document.getElementById("sellerBtn").textContent = "Add Product";
  } else {
    await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload
    });
  }

  e.target.reset();
  fetchAll();
};

fetchAll();
