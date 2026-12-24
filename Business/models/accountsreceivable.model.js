// Business/models/accountsreceivable.model.js — port of analyticsgen4v5/Models/AccountsReceivable.cs (Enterprise.Models.AccountsReceivable).
const mongoose = require("mongoose");

const accountsReceivableSchema = new mongoose.Schema(
  {
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: "ArCustomer", required: true },
    invoiceNumber: { type: String, required: true, trim: true },
    invoiceDate: { type: Date },
    dueDate: { type: Date },
    amount: { type: Number, default: 0 },
    status: { type: String, default: "Unpaid" }, // Unpaid | Paid
    paidDate: { type: Date },
    description: { type: String },
    companyId: { type: String, trim: true },
    companyName: { type: String, trim: true }
  },
  { collection: "AccountsReceivables" }
);

module.exports = mongoose.models.AccountsReceivable || mongoose.model("AccountsReceivable", accountsReceivableSchema);
