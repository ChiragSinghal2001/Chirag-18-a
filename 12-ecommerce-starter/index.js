const express = require("express");
const path = require("path");

const app = express();

let products = [
  { id: 1, name: "T-Shirt", price: 20, description: "Cotton casual t-shirt" },
  { id: 2, name: "Sneakers", price: 65, description: "Comfortable running shoes" },
  { id: 3, name: "Backpack", price: 40, description: "Everyday travel backpack" }
];
let nextProductId = 4;

let cart = [];
let orders = [];
let nextOrderId = 1001;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.post("/api/products", (req, res) => {
  const { name, price, description } = req.body;
  const product = { id: nextProductId++, name, price: Number(price), description };
  products.push(product);
  res.status(201).json(product);
});

app.put("/api/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ error: "Not found" });
  product.name = req.body.name;
  product.price = Number(req.body.price);
  product.description = req.body.description;
  res.json(product);
});

app.get("/api/cart", (req, res) => {
  res.json(cart);
});

app.post("/api/cart", (req, res) => {
  const product = products.find((p) => p.id === Number(req.body.productId));
  if (!product) return res.status(404).json({ error: "Not found" });
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, quantity: 1 });
  }
  res.json(cart);
});

app.delete("/api/cart/:id", (req, res) => {
  cart = cart.filter((item) => item.id !== Number(req.params.id));
  res.json(cart);
});

app.get("/api/orders", (req, res) => {
  res.json(orders);
});

app.post("/api/orders", (req, res) => {
  if (cart.length === 0) return res.status(400).json({ error: "Cart is empty" });
  const { customerName, cardNumber } = req.body;
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const order = {
    id: nextOrderId++,
    customerName,
    cardLast4: String(cardNumber).slice(-4),
    items: [...cart],
    total,
    status: "Paid",
    date: new Date().toLocaleString()
  };
  orders.unshift(order);
  cart = [];
  res.status(201).json(order);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
