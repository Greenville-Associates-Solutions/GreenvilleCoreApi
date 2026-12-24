// Business/models/investmentproposal.model.js — port of analyticsgen4v5/BusinessModels/InvestmentProposal.model.cs (Enterprise.Models.InvestmentProposal).
// customerId references Enterprise.Models.Customer (root Models/Customer.cs), which has no Node port yet -
// stored as a plain number, not an ObjectId ref, until that entity exists on this side (same gap as
// Portfolio.customerId/CustomerHoldings.customerId).
const mongoose = require("mongoose");

const investmentProposalSchema = new mongoose.Schema(
  {
    customerId: { type: Number, required: true },
    analystId: { type: mongoose.Schema.Types.ObjectId, ref: "Analyst", required: true },
    status: { type: String, trim: true, default: "Draft" },
    targetInvestment: { type: Number, required: true, default: 0 },
    analystNotes: { type: String, trim: true, default: null },
    customerDecisionNotes: { type: String, trim: true, default: null },
    createdAt: { type: Date, required: true, default: Date.now },
    submittedAt: { type: Date, default: null },
    acceptedAt: { type: Date, default: null },
    rejectedAt: { type: Date, default: null },
    ordersCreatedAt: { type: Date, default: null },
    version: { type: Number, required: true, default: 1 }
  },
  { collection: "InvestmentProposals" }
);
investmentProposalSchema.index({ customerId: 1 });
investmentProposalSchema.index({ analystId: 1 });

module.exports = mongoose.models.InvestmentProposal || mongoose.model("InvestmentProposal", investmentProposalSchema);
