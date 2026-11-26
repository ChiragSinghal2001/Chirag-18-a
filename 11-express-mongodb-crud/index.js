const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const Product = require("./models/Product");

const app = express();

mongoose
  .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/productsDB")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

app.get("/products/:id", async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
});

app.post("/products", async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json(product);
});

app.put("/products/:id", async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
});

app.delete("/products/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ deleted: true });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
