// Business/models/bankdeposit.model.js — port of analyticsgen4v5/BusinessModels/BankDeposit.cs (Enterprise.Models.BankDeposit).
const mongoose = require("mongoose");

const bankDepositSchema = new mongoose.Schema(
  {
    accountId: { type: mongoose.Schema.Types.ObjectId, ref: "ChartOfAccount", required: true },
    accountName: { type: String, trim: true }, // cached snapshot
    depositType: { type: String, default: "BranchCashCheck" }, // BranchCashCheck | StripeMerchantCC
    depositDate: { type: Date },
    cashAmount: { type: Number, default: 0 },
    blobUrl: { type: String }, // archived deposit slip PDF (container "bankdeposits")
    batchId: { type: mongoose.Schema.Types.ObjectId, ref: "Batch", default: null },
    notes: { type: String },
    companyId: { type: String, trim: true },
    companyName: { type: String, trim: true }
  },
  { collection: "BankDeposits" }
);

module.exports = mongoose.models.BankDeposit || mongoose.model("BankDeposit", bankDepositSchema);
