// Business/controllers/purchaseorder.controller.js — port of analyticsgen4v5/BusinessControllers/PurchaseOrder.controller.cs
// (PurchaseOrderController). vendorId existence isn't checked - Vendor hasn't been ported on this side yet.
const PurchaseOrder = require("../models/purchaseorder.model");
const PurchaseOrderLine = require("../models/purchaseorderline.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await PurchaseOrder.find().sort({ _id: -1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await PurchaseOrder.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    if (!req.body || !req.body.orderNumber) return res.status(400).json({ error: "orderNumber is required." });

    const dup = await PurchaseOrder.findOne({ orderNumber: req.body.orderNumber });
    if (dup) return res.status(400).json({ error: `Order number ${req.body.orderNumber} is already used.` });

    const row = await PurchaseOrder.create({ ...req.body, totalAmount: 0 });
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const PATCHABLE_FIELDS = ["orderNumber", "orderDate", "vendorId", "vendorName", "status", "notes", "companyId", "companyName"];

exports.update = async (req, res) => {
  try {
    const existing = await PurchaseOrder.findById(req.params.id);
    if (!existing) return res.status(404).end();
    const body = req.body || {};

    if (Object.prototype.hasOwnProperty.call(body, "orderNumber") && body.orderNumber.toLowerCase() !== existing.orderNumber.toLowerCase()) {
      const dup = await PurchaseOrder.findOne({ _id: { $ne: existing._id }, orderNumber: body.orderNumber });
      if (dup) return res.status(400).json({ error: `Order number ${body.orderNumber} is already used.` });
    }

    for (const field of PATCHABLE_FIELDS) {
      if (Object.prototype.hasOwnProperty.call(body, field)) existing[field] = body[field];
    }
    // totalAmount is never accepted here - only purchaseorderline recalculates it
    await existing.save();
    res.json(existing);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await PurchaseOrder.findById(req.params.id);
    if (!row) return res.status(404).end();

    const hasLines = await PurchaseOrderLine.exists({ purchaseOrderId: row._id });
    if (hasLines) return res.status(400).json({ error: "Remove this order's line items first." });

    await row.deleteOne();
    res.json({ success: true, id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
