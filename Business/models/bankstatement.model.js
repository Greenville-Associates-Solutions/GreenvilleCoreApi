// Business/models/bankstatement.model.js — port of analyticsgen4v5/BusinessModels/BankStatement.cs (Enterprise.Models.BankStatement).
const mongoose = require("mongoose");

const bankStatementSchema = new mongoose.Schema(
  {
    accountId: { type: mongoose.Schema.Types.ObjectId, ref: "ChartOfAccount", required: true },
    accountName: { type: String, trim: true }, // cached snapshot
    year: { type: Number, required: true },
    month: { type: Number, required: true, min: 1, max: 12 },
    statementDate: { type: Date },
    blobUrl: { type: String }, // archived PDF (container "bankstatements")
    notes: { type: String },
    companyId: { type: String, trim: true },
    companyName: { type: String, trim: true }
  },
  { collection: "BankStatements" }
);
bankStatementSchema.index({ accountId: 1, year: 1, month: 1 }, { unique: true });

module.exports = mongoose.models.BankStatement || mongoose.model("BankStatement", bankStatementSchema);
