const productList = document.getElementById("productList");
const productForm = document.getElementById("productForm");

async function loadProducts() {
  const res = await fetch("/api/products");
  const products = await res.json();

  productList.innerHTML = "";
  products.forEach((p) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${p.name}</h3>
      <p>ID: ${p.id}</p>
      <p>Price: $${p.price}</p>
      <p>Rating: ${p.rating} / 5</p>
    `;
    productList.appendChild(card);
  });
}

productForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const price = document.getElementById("price").value;
  const rating = document.getElementById("rating").value;

  await fetch("/api/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, price, rating })
  });

  productForm.reset();
  loadProducts();
});

loadProducts();
