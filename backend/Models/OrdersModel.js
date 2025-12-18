const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  name: String,
  qty: Number,
  price: Number,
  mode: String,
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true, // Make this required for new entries
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = {
  OrderModel: mongoose.model("order", OrderSchema),
};