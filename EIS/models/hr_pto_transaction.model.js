// EIS/models/hr_pto_transaction.model.js — port of analyticsgen4v5/BusinessModels/HR_PTO_TRANSACTION.cs (Enterprise.Models.HR_PTO_TRANSACTION).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const hr_pto_transactionSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    transactionID: { type: Number, default: null },
    pTOID: { type: Number, default: null },
    transactionDate: { type: Date, default: null },
    amount: { type: Number, default: null },
    notes: { type: String, trim: true, default: null }
  },
  { collection: "HR_PTO_TRANSACTIONs" }
);
hr_pto_transactionSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.HR_PTO_TRANSACTION || mongoose.model("HR_PTO_TRANSACTION", hr_pto_transactionSchema);
