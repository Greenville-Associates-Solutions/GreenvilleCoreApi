// Business/models/investmentproposalstock.model.js — port of analyticsgen4v5/BusinessModels/InvestmentPrposalStock.model.cs (Enterprise.Models.InvestmentProposalStock).
const mongoose = require("mongoose");

const investmentProposalStockSchema = new mongoose.Schema(
  {
    investmentProposalId: { type: mongoose.Schema.Types.ObjectId, ref: "InvestmentProposal", required: true },
    ticker: { type: String, required: true, trim: true, default: "" },
    companyName: { type: String, trim: true, default: null },
    targetInvestment: { type: Number, required: true, default: 0 },
    proposedQuantity: { type: Number, default: null },
    referencePrice: { type: Number, default: null },
    referencePriceAt: { type: Date, default: null },
    analystRationale: { type: String, trim: true, default: null }
  },
  { collection: "InvestmentProposalStocks" }
);
investmentProposalStockSchema.index({ investmentProposalId: 1 });

module.exports = mongoose.models.InvestmentProposalStock || mongoose.model("InvestmentProposalStock", investmentProposalStockSchema);
