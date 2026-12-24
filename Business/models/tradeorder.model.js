// Business/models/tradeorder.model.js — port of analyticsgen4v5/BusinessModels/TradeOrder.cs (Enterprise.Models.TradeOrder).
const mongoose = require("mongoose");

const tradeOrderSchema = new mongoose.Schema(
  {
    portfolioId: { type: mongoose.Schema.Types.ObjectId, ref: "Portfolio", required: true },
    portfolioStockId: { type: mongoose.Schema.Types.ObjectId, ref: "PortfolioStock", required: true },
    traderId: { type: mongoose.Schema.Types.ObjectId, ref: "Trader", required: true },
    quantity: { type: Number, required: true },
    executionPrice: { type: Number, required: true },
    executedAt: { type: Date, required: true },
    orderType: { type: String, required: true, trim: true },
    userId: { type: String, trim: true, default: null },
    instance: { type: String, trim: true, default: null },
    region: { type: String, trim: true, default: null },
    company: { type: String, trim: true, default: null },
    investmentProposalId: { type: mongoose.Schema.Types.ObjectId, ref: "InvestmentProposal", default: null },
    investmentProposalStockId: { type: mongoose.Schema.Types.ObjectId, ref: "InvestmentProposalStock", default: null },
    statusField: { type: String, trim: true, default: "Pending" },
    requestedInvestment: { type: Number, default: null }
  },
  { collection: "TradeOrders" }
);
tradeOrderSchema.index({ portfolioId: 1 });
tradeOrderSchema.index({ traderId: 1 });

module.exports = mongoose.models.TradeOrder || mongoose.model("TradeOrder", tradeOrderSchema);
