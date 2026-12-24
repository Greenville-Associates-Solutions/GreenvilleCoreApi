// Business/models/bankdepositcheck.model.js — port of analyticsgen4v5/BusinessModels/BankDepositCheck.cs (Enterprise.Models.BankDepositCheck).
const mongoose = require("mongoose");

const bankDepositCheckSchema = new mongoose.Schema(
  {
    bankDepositId: { type: mongoose.Schema.Types.ObjectId, ref: "BankDeposit", required: true },
    checkNumber: { type: String, trim: true },
    payerName: { type: String, trim: true },
    customerBankAccountId: { type: mongoose.Schema.Types.ObjectId, ref: "CustomerBankAccount", default: null },
    amount: { type: Number, required: true },
    blobUrl: { type: String } // archived check PDF (container "bankdepositchecks")
  },
  { collection: "BankDepositChecks" }
);

module.exports = mongoose.models.BankDepositCheck || mongoose.model("BankDepositCheck", bankDepositCheckSchema);
