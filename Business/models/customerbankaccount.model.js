// Business/models/customerbankaccount.model.js — port of analyticsgen4v5/BusinessModels/CustomerBankAccount.cs
// (Enterprise.Models.CustomerBankAccount). Lookup of the banks SMB customers write checks against.
const mongoose = require("mongoose");

const customerBankAccountSchema = new mongoose.Schema(
  {
    bankName: { type: String, required: true, trim: true },
    addressLine1: { type: String, trim: true },
    city: { type: String, trim: true },
    state: { type: String, trim: true },
    postalCode: { type: String, trim: true },
    stockTicker: { type: String, trim: true }, // e.g. "JPM", "WFC" - null for a privately held bank
    instanceId: { type: String, trim: true } // the auditor instance this bank record belongs to
  },
  { collection: "CustomerBankAccounts" }
);

module.exports = mongoose.models.CustomerBankAccount || mongoose.model("CustomerBankAccount", customerBankAccountSchema);
