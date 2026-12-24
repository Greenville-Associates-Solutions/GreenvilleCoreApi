// Business/models/salesorderline.model.js — port of analyticsgen4v5/BusinessModels/SalesOrderLine.cs
// (Enterprise.Models.SalesOrderLine). productId has no FK here - ConsultingProduct hasn't been ported on this
// side yet; kept as a plain id until it is.
const mongoose = require("mongoose");

const salesOrderLineSchema = new mongoose.Schema(
  {
    salesOrderId: { type: mongoose.Schema.Types.ObjectId, ref: "SalesOrder", required: true },
    productId: { type: String, required: true, trim: true },
    productName: { type: String, trim: true }, // cached snapshot
    quantity: { type: Number, default: 1 },
    unitPrice: { type: Number, default: 0 },
    extendedPrice: { type: Number, default: 0 },
    notes: { type: String }
  },
  { collection: "SalesOrderLines" }
);

module.exports = mongoose.models.SalesOrderLine || mongoose.model("SalesOrderLine", salesOrderLineSchema);
