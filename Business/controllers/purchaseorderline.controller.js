// Business/controllers/purchaseorderline.controller.js — port of analyticsgen4v5/BusinessControllers/PurchaseOrderLine.controller.cs
// (PurchaseOrderLineController). GInventory lookup is a no-op stub here - that table lives in GemControllers'
// own domain, not yet ported on this side; inventoryItemId/description stay null, the same non-fatal
// degradation the C# source already uses when the row doesn't exist.
const PurchaseOrderLine = require("../models/purchaseorderline.model");
const PurchaseOrder = require("../models/purchaseorder.model");

async function recalcOrderTotal(purchaseOrderId) {
  const order = await PurchaseOrder.findById(purchaseOrderId);
  if (!order) return;
  const agg = await PurchaseOrderLine.aggregate([
    { $match: { purchaseOrderId: order._id } },
    { $group: { _id: null, total: { $sum: "$extendedCost" } } }
  ]);
  order.totalAmount = agg.length ? agg[0].total : 0;
  await order.save();
}

exports.getAll = async (req, res) => {
  try {
    res.json(await PurchaseOrderLine.find().sort({ _id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByOrder = async (req, res) => {
  try {
    const rows = await PurchaseOrderLine.find({ purchaseOrderId: req.params.purchaseOrderId }).sort({ _id: 1 });
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await PurchaseOrderLine.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { purchaseOrderId, quantity, unitCost } = req.body || {};
    if (!purchaseOrderId) return res.status(400).json({ error: "purchaseOrderId is required." });

    const order = await PurchaseOrder.findById(purchaseOrderId);
    if (!order) return res.status(400).json({ error: `PurchaseOrder ${purchaseOrderId} doesn't exist.` });

    const row = await PurchaseOrderLine.create({
      ...req.body,
      extendedCost: (quantity ?? 1) * (unitCost ?? 0)
    });
    await recalcOrderTotal(purchaseOrderId);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const existing = await PurchaseOrderLine.findById(req.params.id);
    if (!existing) return res.status(404).end();
    const body = req.body || {};

    for (const field of ["gInventoryId", "quantity", "unitCost", "notes"]) {
      if (Object.prototype.hasOwnProperty.call(body, field)) existing[field] = body[field];
    }
    existing.extendedCost = existing.quantity * existing.unitCost;

    await existing.save();
    await recalcOrderTotal(existing.purchaseOrderId);
    res.json(existing);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await PurchaseOrderLine.findByIdAndDelete(req.params.id);
    if (!row) return res.status(404).end();
    await recalcOrderTotal(row.purchaseOrderId);
    res.json({ success: true, id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
