// Business/models/salesinvoiceline.model.js — port of analyticsgen4v5/BusinessModels/SalesInvoiceLine.cs
// (Enterprise.Models.SalesInvoiceLine). productId has no FK here - ConsultingProduct hasn't been ported yet.
const mongoose = require("mongoose");

const salesInvoiceLineSchema = new mongoose.Schema(
  {
    salesInvoiceId: { type: mongoose.Schema.Types.ObjectId, ref: "SalesInvoice", required: true },
    productId: { type: String, required: true, trim: true },
    productName: { type: String, trim: true }, // cached snapshot
    quantity: { type: Number, default: 1 },
    unitPrice: { type: Number, default: 0 },
    extendedPrice: { type: Number, default: 0 },
    notes: { type: String }
  },
  { collection: "SalesInvoiceLines" }
);

module.exports = mongoose.models.SalesInvoiceLine || mongoose.model("SalesInvoiceLine", salesInvoiceLineSchema);
