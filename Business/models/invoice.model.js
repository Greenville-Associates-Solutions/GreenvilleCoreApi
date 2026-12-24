// Business/models/invoice.model.js — port of analyticsgen4v5/Models/Invoice.cs (Enterprise.Models.Invoice).
// One row per customer per billing period, generated from apiusage.html's already-computed line items.
const mongoose = require("mongoose");

const invoiceSchema = new mongoose.Schema(
  {
    customerKey: { type: String, required: true, trim: true }, // stable even when there's no Customer row
    customerId: { type: String, trim: true, default: null },
    customerName: { type: String, trim: true },
    periodStart: { type: Date, required: true },
    periodEnd: { type: Date, required: true },
    currency: { type: String, default: "USD" },
    totalAmount: { type: Number, default: 0 },
    linesJson: { type: String }, // the line items as sent, for re-display without re-deriving them
    pdfBlobUrl: { type: String },
    generatedDate: { type: Date },
    companyId: { type: String, trim: true },
    companyName: { type: String, trim: true },
    glTransactionId: { type: mongoose.Schema.Types.ObjectId, ref: "GLTransaction", default: null }
  },
  { collection: "Invoices" }
);

module.exports = mongoose.models.Invoice || mongoose.model("Invoice", invoiceSchema);
