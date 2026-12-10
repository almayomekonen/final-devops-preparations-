require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const connectDB = require("./db");

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

const Item = mongoose.model(
  "Item",
  new mongoose.Schema(
    { name: { type: String, required: true } },
    { timestamps: true },
  ),
);

app.get("/", (req, res) => {
  res.send("Hello from the app!");
});

app.get("/health", (req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;
  res.status(dbConnected ? 200 : 503).json({
    status: dbConnected ? "ok" : "degraded",
    db: dbConnected ? "connected" : "disconnected",
  });
});

app.get("/items", async (req, res) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch items" });
  }
});

connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("Failed to start:", err.message);
    process.exit(1);
  });
