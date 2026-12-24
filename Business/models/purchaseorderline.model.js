// Business/models/purchaseorderline.model.js — port of analyticsgen4v5/BusinessModels/PurchaseOrderLine.cs
// (Enterprise.Models.PurchaseOrderLine). gInventoryId has no FK here - GInventory lives in GemControllers'
// own domain (a wholly separate C# database, GemContext), not yet ported at all on this side; kept as a plain
// id, same graceful "no cached snapshot available yet" degradation the C# source already uses when the row
// doesn't exist.
const mongoose = require("mongoose");

const purchaseOrderLineSchema = new mongoose.Schema(
  {
    purchaseOrderId: { type: mongoose.Schema.Types.ObjectId, ref: "PurchaseOrder", required: true },
    gInventoryId: { type: String, trim: true, default: null },
    inventoryItemId: { type: String, trim: true }, // cached snapshot, null until GInventory is ported
    description: { type: String },
    quantity: { type: Number, default: 1 },
    unitCost: { type: Number, default: 0 },
    extendedCost: { type: Number, default: 0 },
    notes: { type: String }
  },
  { collection: "PurchaseOrderLines" }
);

module.exports = mongoose.models.PurchaseOrderLine || mongoose.model("PurchaseOrderLine", purchaseOrderLineSchema);
