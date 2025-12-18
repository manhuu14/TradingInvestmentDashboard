require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const { HoldingsModel } = require("./Models/HoldingsModel.js");
const { PositionModel } = require("./Models/PositionModel.js");
const { OrderModel } = require("./Models/OrdersModel.js");
const authRoute = require("./routes/auth.js");
const { requireAuth } = require("./Middlewares/AuthMiddleware");

const app = express();

const PORT = process.env.PORT || 3002;
const MONGO_URL = process.env.MONGO_URL;

/* -------------------- Middleware -------------------- */
app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3001", "http://localhost:3002"], // Add your frontend URLs
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

/* -------------------- Routes -------------------- */

// Auth routes (public - no authentication required)
app.use("/api/auth", authRoute);

// Protected routes - require authentication
// Holdings (protected)
app.get("/allHoldings", requireAuth, async (req, res) => {
  try {
    const allHoldings = await HoldingsModel.find({ userId: req.user._id });
    res.json(allHoldings);
  } catch (error) {
    res.status(500).json({ message: "Error fetching holdings" });
  }
});

// Positions (protected)
app.get("/allPositions", requireAuth, async (req, res) => {
  try {
    const allPositions = await PositionModel.find({ userId: req.user._id });
    res.json(allPositions);
  } catch (error) {
    res.status(500).json({ message: "Error fetching positions" });
  }
});

// Orders (protected)
app.post("/newOrder", requireAuth, async (req, res) => {
  try {
    const newOrder = new OrderModel({
      name: req.body.name,
      qty: req.body.qty,
      price: req.body.price,
      mode: req.body.mode,
      userId: req.user._id, // Associate order with logged-in user
    });

    await newOrder.save();
    res.json({
      message: "Order saved successfully!",
      success: true,
      order: newOrder,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error saving order",
      success: false,
    });
  }
});

/* -------------------- Server + DB -------------------- */
mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log("✅ MongoDB connected successfully");
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err));