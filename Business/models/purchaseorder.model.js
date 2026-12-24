// Business/models/purchaseorder.model.js — port of analyticsgen4v5/BusinessModels/PurchaseOrder.cs
// (Enterprise.Models.PurchaseOrder). vendorId has no FK on this side yet - Vendor hasn't been ported (not in
// SecurityModels/Audit/BusinessControllers' first waves); kept as a plain id until it is.
const mongoose = require("mongoose");

const purchaseOrderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, required: true, trim: true },
    orderDate: { type: Date },
    vendorId: { type: String, trim: true, default: null },
    vendorName: { type: String, trim: true },
    status: { type: String, default: "Open" }, // Open | Received | Cancelled
    totalAmount: { type: Number, default: 0 }, // cached sum of its PurchaseOrderLine.extendedCost rows
    notes: { type: String },
    companyId: { type: String, trim: true },
    companyName: { type: String, trim: true }
  },
  { collection: "PurchaseOrders" }
);
purchaseOrderSchema.index({ orderNumber: 1 }, { unique: true });

module.exports = mongoose.models.PurchaseOrder || mongoose.model("PurchaseOrder", purchaseOrderSchema);
