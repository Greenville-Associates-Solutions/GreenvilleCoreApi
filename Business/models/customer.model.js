// Business/models/customer.model.js — port of analyticsgen4v5/Models/Customer.cs (Enterprise.Models.Customer).
// This is the entity CustomerId gaps elsewhere in Business/ (Portfolio, CustomerHoldings, InvestmentProposal,
// SectorSelection) were flagged against - they still store a plain number rather than an ObjectId ref to this
// collection, since fixing that up is a retroactive migration beyond this file's own scope.
// addressId references Enterprise.Models.Address, which has no Node port yet - stored as a plain number.
const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema(
  {
    customerId: { type: String, trim: true, default: null },
    tenantid: { type: String, trim: true, default: null },
    userId: { type: String, required: true, trim: true },
    fullName: { type: String, trim: true, default: null },
    account: { type: String, trim: true, default: null },
    subaccount: { type: String, trim: true, default: null },
    microsoftID: { type: String, trim: true, default: null },
    alohaID: { type: String, trim: true, default: null },
    oracleID: { type: String, trim: true, default: null },
    addressId: { type: Number, default: null },
    createdAt: { type: Date, required: true, default: Date.now },
    primaryTraderId: { type: mongoose.Schema.Types.ObjectId, ref: "Trader", default: null },
    secondaryTraderId: { type: mongoose.Schema.Types.ObjectId, ref: "Trader", default: null },
    traderGroup: { type: String, trim: true, default: null }
  },
  { collection: "Customers" }
);
customerSchema.index({ userId: 1 });

module.exports = mongoose.models.Customer || mongoose.model("Customer", customerSchema);
