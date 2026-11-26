const express = require("express");
const path = require("path");

const app = express();

let products = [
  { id: 1, name: "Laptop", price: 800, description: "Lightweight work laptop" },
  { id: 2, name: "Headphones", price: 120, description: "Wireless over-ear headphones" }
];
let nextId = 3;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/products", (req, res) => {
  res.json(products);
});

app.get("/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
});

app.post("/products", (req, res) => {
  const { name, price, description } = req.body;
  const newProduct = { id: nextId++, name, price: Number(price), description };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.put("/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ error: "Product not found" });
  product.name = req.body.name;
  product.price = Number(req.body.price);
  product.description = req.body.description;
  res.json(product);
});

app.delete("/products/:id", (req, res) => {
  products = products.filter((p) => p.id !== Number(req.params.id));
  res.json({ deleted: true });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
