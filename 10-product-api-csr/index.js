const express = require("express");
const path = require("path");

const app = express();

const products = [
  { id: 1, name: "Keyboard", price: 45, rating: 4.5 },
  { id: 2, name: "Mouse", price: 25, rating: 4.2 },
  { id: 3, name: "Monitor", price: 220, rating: 4.8 }
];
let nextId = 4;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.post("/api/products", (req, res) => {
  const { name, price, rating } = req.body;
  const newProduct = {
    id: nextId++,
    name,
    price: Number(price),
    rating: Number(rating)
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
