// Business/models/customerholdings.model.js — port of analyticsgen4v5/BusinessModels/CustomerHoldings.cs (Enterprise.Models.CustomerHoldings).
const mongoose = require("mongoose");

const customerHoldingsSchema = new mongoose.Schema(
  {
    customerId: { type: Number, required: true },
    portfolioName: { type: String, trim: true, default: null },
    totalMarketValue: { type: Number, required: true, default: 0 },
    totalCostBasis: { type: Number, required: true, default: 0 },
    totalGainLoss: { type: Number, required: true, default: 0 },
    assetCount: { type: Number, required: true, default: 0 },
    createdDate: { type: Date, required: true, default: Date.now },
    lastUpdated: { type: Date, default: null }
  },
  { collection: "CustomerHoldings" }
);
customerHoldingsSchema.index({ customerId: 1 });

module.exports = mongoose.models.CustomerHoldings || mongoose.model("CustomerHoldings", customerHoldingsSchema);
