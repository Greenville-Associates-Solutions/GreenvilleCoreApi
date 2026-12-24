// Business/models/gltransaction.model.js — port of analyticsgen4v5/Models/GLTransaction.cs (Enterprise.Models.GLTransaction).
// IsChanged/ChangeDate are stamped only by the "update" action (POST update/:id), never editable directly.
const mongoose = require("mongoose");

const glTransactionSchema = new mongoose.Schema(
  {
    year: { type: Number, required: true },
    month: { type: Number, required: true, min: 1, max: 12 },
    accountId: { type: mongoose.Schema.Types.ObjectId, ref: "ChartOfAccount", required: true },
    subAccountId: { type: mongoose.Schema.Types.ObjectId, ref: "ChartOfAccount", default: null },
    amount: { type: Number, required: true }, // signed: positive increases the balance, negative decreases it
    description: { type: String },
    companyId: { type: String, trim: true },
    companyName: { type: String, trim: true },
    isChanged: { type: Boolean, default: false },
    changeDate: { type: Date, default: null }
  },
  { collection: "GLTransactions" }
);

module.exports = mongoose.models.GLTransaction || mongoose.model("GLTransaction", glTransactionSchema);
