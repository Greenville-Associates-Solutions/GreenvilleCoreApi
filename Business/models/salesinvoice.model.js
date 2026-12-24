// Business/models/salesinvoice.model.js — port of analyticsgen4v5/BusinessModels/SalesInvoice.cs
// (Enterprise.Models.SalesInvoice). customerId has no FK here - ArCustomer hasn't been ported on this side
// yet. glTransactionId is set only by the "post" action (POST post/:id) - never accepted on create/update.
const mongoose = require("mongoose");

const salesInvoiceSchema = new mongoose.Schema(
  {
    salesOrderId: { type: mongoose.Schema.Types.ObjectId, ref: "SalesOrder", default: null },
    customerId: { type: String, required: true, trim: true },
    invoiceNumber: { type: String, required: true, trim: true },
    invoiceDate: { type: Date },
    dueDate: { type: Date },
    totalAmount: { type: Number, default: 0 }, // cached sum of its SalesInvoiceLine.extendedPrice rows
    status: { type: String, default: "Draft" }, // Draft | Posted | Paid
    glTransactionId: { type: mongoose.Schema.Types.ObjectId, ref: "GLTransaction", default: null },
    notes: { type: String },
    companyId: { type: String, trim: true },
    companyName: { type: String, trim: true }
  },
  { collection: "SalesInvoices" }
);
salesInvoiceSchema.index({ invoiceNumber: 1 }, { unique: true });

module.exports = mongoose.models.SalesInvoice || mongoose.model("SalesInvoice", salesInvoiceSchema);
