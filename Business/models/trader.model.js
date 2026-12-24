// Business/models/trader.model.js — port of analyticsgen4v5/BusinessModels/Trader.cs (Enterprise.Models.Trader).
const mongoose = require("mongoose");

const traderSchema = new mongoose.Schema(
  {
    staffUserId: { type: String, required: true, trim: true },
    fullName: { type: String, trim: true },
    isActive: { type: Boolean, default: false },
    userId: { type: String, trim: true, default: null },
    instance: { type: String, trim: true },
    region: { type: String, trim: true }
  },
  { collection: "Traders" }
);

module.exports = mongoose.models.Trader || mongoose.model("Trader", traderSchema);
