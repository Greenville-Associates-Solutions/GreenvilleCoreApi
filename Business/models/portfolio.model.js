// Business/models/portfolio.model.js — port of analyticsgen4v5/BusinessModels/Portfolio.cs (Enterprise.Models.Portfolio).
// customerId references Enterprise.Models.Customer (root Models/Customer.cs), which has no Node port yet -
// stored as a plain number, not an ObjectId ref, until that entity exists on this side.
const mongoose = require("mongoose");

const portfolioSchema = new mongoose.Schema(
  {
    instance: { type: String, trim: true, default: null },
    region: { type: String, trim: true, default: null },
    userId: { type: String, required: true, trim: true },
    portfolioTargetInvestment: { type: Number, required: true, default: 0 },
    customerId: { type: Number, default: null }
  },
  { collection: "Portfolios" }
);
portfolioSchema.index({ userId: 1 });

module.exports = mongoose.models.Portfolio || mongoose.model("Portfolio", portfolioSchema);
