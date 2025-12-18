const mongoose = require("mongoose");

const HoldingsSchema = new mongoose.Schema({
  name: String,
  qty: Number,
  avg: Number,
  price: Number,
  net: String,
  day: String,
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true, // Make this required for new entries
  },
});

module.exports = {
  HoldingsModel: mongoose.model("holding", HoldingsSchema),
};