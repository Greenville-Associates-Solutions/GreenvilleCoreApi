// Business/models/analyst.model.js — port of analyticsgen4v5/BusinessModels/Analyst.cs (Enterprise.Models.Analyst).
// The trading/investment-proposal analyst role, distinct from CreditAnalyst (the credit-bureau reviewer role).
const mongoose = require("mongoose");

const analystSchema = new mongoose.Schema(
  {
    staffUserId: { type: String, required: true, trim: true },
    fullName: { type: String, trim: true },
    isActive: { type: Boolean, default: false }
  },
  { collection: "Analysts" }
);

module.exports = mongoose.models.Analyst || mongoose.model("Analyst", analystSchema);
