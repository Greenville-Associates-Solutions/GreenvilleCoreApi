// Business/models/chartofaccount.model.js — port of analyticsgen4v5/Models/ChartOfAccount.cs (Enterprise.Models.ChartOfAccount).
// A real double-entry-style chart of accounts, distinct from Account/SubAccount (customer billing accounts).
const mongoose = require("mongoose");

const chartOfAccountSchema = new mongoose.Schema(
  {
    accountNumber: { type: String, required: true, trim: true }, // e.g. "1000", "4010"
    accountName: { type: String, required: true, trim: true },
    accountType: { type: String, required: true, trim: true }, // Asset | Liability | Equity | Revenue | Expense
    parentAccountId: { type: mongoose.Schema.Types.ObjectId, ref: "ChartOfAccount", default: null },
    isActive: { type: Boolean, default: true },
    description: { type: String },
    companyId: { type: String, trim: true },
    companyName: { type: String, trim: true }
  },
  { collection: "ChartOfAccounts" }
);
chartOfAccountSchema.index({ accountNumber: 1 }, { unique: true });

module.exports = mongoose.models.ChartOfAccount || mongoose.model("ChartOfAccount", chartOfAccountSchema);
