// Business/models/accountspayable.model.js — port of analyticsgen4v5/Models/AccountsPayable.cs
// (Enterprise.Models.AccountsPayable). vendorId has no FK here - Vendor hasn't been ported on this side yet.
const mongoose = require("mongoose");

const accountsPayableSchema = new mongoose.Schema(
  {
    vendorId: { type: String, trim: true, default: null },
    vendorName: { type: String, required: true, trim: true },
    invoiceNumber: { type: String, required: true, trim: true },
    invoiceDate: { type: Date },
    dueDate: { type: Date },
    amount: { type: Number, default: 0 },
    status: { type: String, default: "Unpaid" }, // Unpaid | Paid
    paidDate: { type: Date },
    billBlobUrl: { type: String }, // archived bill (container "accountspayablebills")
    description: { type: String },
    companyId: { type: String, trim: true },
    companyName: { type: String, trim: true }
  },
  { collection: "AccountsPayables" }
);

module.exports = mongoose.models.AccountsPayable || mongoose.model("AccountsPayable", accountsPayableSchema);
