// Business/models/invoice.model.js — port of analyticsgen4v5/Models/Invoice.cs (Enterprise.Models.Invoice).
// One row per customer per billing period, generated from apiusage.html's already-computed line items.
// Registered as "BusinessInvoice", not "Invoice": models/invoiceModel.js already registers "Invoice" for an
// unrelated customer-billing entity (different collection - lowercase "invoices" vs this one's "Invoices" -
// but the same Mongoose model-name registry key), and whichever file requires first would otherwise win that
// race and silently hand both callers the wrong schema.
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

module.exports = mongoose.models.BusinessInvoice || mongoose.model("BusinessInvoice", invoiceSchema);
