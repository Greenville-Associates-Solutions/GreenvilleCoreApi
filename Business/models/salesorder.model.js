// Business/models/salesorder.model.js — port of analyticsgen4v5/BusinessModels/SalesOrder.cs
// (Enterprise.Models.SalesOrder). customerId has no FK here - ArCustomer hasn't been ported on this side yet;
// kept as a plain id until it is.
const mongoose = require("mongoose");

const salesOrderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, required: true, trim: true },
    orderDate: { type: Date },
    customerId: { type: String, required: true, trim: true },
    status: { type: String, default: "Open" }, // Open | Invoiced | Cancelled
    totalAmount: { type: Number, default: 0 }, // cached sum of its SalesOrderLine.extendedPrice rows
    notes: { type: String },
    companyId: { type: String, trim: true },
    companyName: { type: String, trim: true }
  },
  { collection: "SalesOrders" }
);
salesOrderSchema.index({ orderNumber: 1 }, { unique: true });

module.exports = mongoose.models.SalesOrder || mongoose.model("SalesOrder", salesOrderSchema);
