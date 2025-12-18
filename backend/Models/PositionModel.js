const mongoose = require("mongoose");

const PositionSchema = new mongoose.Schema({
  product: String,
  name: String,
  qty: Number,
  avg: Number,
  price: Number,
  net: String,
  day: String,
  isLoss: Boolean,
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true, // Make this required for new entries
  },
});

module.exports = {
  PositionModel: mongoose.model("position", PositionSchema),
};