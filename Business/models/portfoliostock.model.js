// Business/models/portfoliostock.model.js — port of analyticsgen4v5/BusinessModels/PortfolioStock.cs (Enterprise.Models.PortfolioStock).
const mongoose = require("mongoose");

const portfolioStockSchema = new mongoose.Schema(
  {
    instance: { type: String, trim: true, default: null },
    region: { type: String, trim: true, default: null },
    ticker: { type: String, trim: true, default: null },
    portfolioId: { type: mongoose.Schema.Types.ObjectId, ref: "Portfolio", required: true },
    companyName: { type: String, trim: true, default: null },
    shares: { type: Number, required: true, default: 0 },
    previousDayPrice: { type: Number, required: true, default: 0 },
    previousDayDate: { type: String, required: true, trim: true },
    stockTargetInvestment: { type: Number, required: true, default: 0 }
  },
  { collection: "PortfolioStocks" }
);
portfolioStockSchema.index({ portfolioId: 1 });

module.exports = mongoose.models.PortfolioStock || mongoose.model("PortfolioStock", portfolioStockSchema);
