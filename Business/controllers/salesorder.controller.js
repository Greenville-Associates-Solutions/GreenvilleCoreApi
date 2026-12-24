// Business/controllers/salesorder.controller.js — port of analyticsgen4v5/BusinessControllers/SalesOrder.controller.cs
// (SalesOrderController). customerId existence isn't checked - ArCustomer hasn't been ported on this side yet.
const SalesOrder = require("../models/salesorder.model");
const SalesOrderLine = require("../models/salesorderline.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await SalesOrder.find().sort({ _id: -1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await SalesOrder.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { orderNumber, customerId } = req.body || {};
    if (!orderNumber || !customerId) return res.status(400).json({ error: "orderNumber and customerId are required." });

    const dup = await SalesOrder.findOne({ orderNumber });
    if (dup) return res.status(400).json({ error: `Order number ${orderNumber} is already used.` });

    const row = await SalesOrder.create({ ...req.body, totalAmount: 0 });
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const PATCHABLE_FIELDS = ["orderNumber", "orderDate", "customerId", "status", "notes", "companyId", "companyName"];

exports.update = async (req, res) => {
  try {
    const existing = await SalesOrder.findById(req.params.id);
    if (!existing) return res.status(404).end();
    const body = req.body || {};

    if (Object.prototype.hasOwnProperty.call(body, "orderNumber") && body.orderNumber.toLowerCase() !== existing.orderNumber.toLowerCase()) {
      const dup = await SalesOrder.findOne({ _id: { $ne: existing._id }, orderNumber: body.orderNumber });
      if (dup) return res.status(400).json({ error: `Order number ${body.orderNumber} is already used.` });
    }

    for (const field of PATCHABLE_FIELDS) {
      if (Object.prototype.hasOwnProperty.call(body, field)) existing[field] = body[field];
    }
    await existing.save();
    res.json(existing);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await SalesOrder.findById(req.params.id);
    if (!row) return res.status(404).end();

    const hasLines = await SalesOrderLine.exists({ salesOrderId: row._id });
    if (hasLines) return res.status(400).json({ error: "Remove this order's line items first." });

    await row.deleteOne();
    res.json({ success: true, id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
