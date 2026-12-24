// Business/models/creditanalyst.model.js — port of analyticsgen4v5/BusinessModels/CreditAnalyst.cs
// (Enterprise.Models.CreditAnalyst). The reviewer role on the CustomerBlob credit-bureau workflow - distinct
// from Analyst, the trading/investment-proposal analyst role.
const mongoose = require("mongoose");

const creditAnalystSchema = new mongoose.Schema(
  {
    staffUserId: { type: String, required: true, trim: true },
    fullName: { type: String, trim: true },
    email: { type: String, trim: true },
    phone: { type: String, trim: true },
    isActive: { type: Boolean, default: true },
    address1: { type: String, trim: true },
    address2: { type: String, trim: true },
    city: { type: String, trim: true },
    state: { type: String, trim: true },
    zip: { type: String, trim: true },
    county: { type: String, trim: true },
    country: { type: String, trim: true }
  },
  { collection: "CreditAnalysts" }
);

module.exports = mongoose.models.CreditAnalyst || mongoose.model("CreditAnalyst", creditAnalystSchema);
