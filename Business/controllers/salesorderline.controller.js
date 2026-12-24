// Business/controllers/salesorderline.controller.js — port of analyticsgen4v5/BusinessControllers/SalesOrderLine.controller.cs
// (SalesOrderLineController). productId existence/productName snapshot isn't checked - ConsultingProduct
// hasn't been ported on this side yet; productName is taken from the body as-is if supplied.
const SalesOrderLine = require("../models/salesorderline.model");
const SalesOrder = require("../models/salesorder.model");

async function recalcOrderTotal(salesOrderId) {
  const order = await SalesOrder.findById(salesOrderId);
  if (!order) return;
  const agg = await SalesOrderLine.aggregate([
    { $match: { salesOrderId: order._id } },
    { $group: { _id: null, total: { $sum: "$extendedPrice" } } }
  ]);
  order.totalAmount = agg.length ? agg[0].total : 0;
  await order.save();
}

exports.getAll = async (req, res) => {
  try {
    res.json(await SalesOrderLine.find().sort({ _id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByOrder = async (req, res) => {
  try {
    const rows = await SalesOrderLine.find({ salesOrderId: req.params.salesOrderId }).sort({ _id: 1 });
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await SalesOrderLine.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { salesOrderId, productId, quantity, unitPrice } = req.body || {};
    if (!salesOrderId || !productId) return res.status(400).json({ error: "salesOrderId and productId are required." });

    const order = await SalesOrder.findById(salesOrderId);
    if (!order) return res.status(400).json({ error: `SalesOrder ${salesOrderId} doesn't exist.` });

    const row = await SalesOrderLine.create({
      ...req.body,
      extendedPrice: (quantity ?? 1) * (unitPrice ?? 0)
    });
    await recalcOrderTotal(salesOrderId);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const existing = await SalesOrderLine.findById(req.params.id);
    if (!existing) return res.status(404).end();
    const body = req.body || {};

    for (const field of ["productId", "productName", "quantity", "unitPrice", "notes"]) {
      if (Object.prototype.hasOwnProperty.call(body, field)) existing[field] = body[field];
    }
    existing.extendedPrice = existing.quantity * existing.unitPrice;

    await existing.save();
    await recalcOrderTotal(existing.salesOrderId);
    res.json(existing);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await SalesOrderLine.findByIdAndDelete(req.params.id);
    if (!row) return res.status(404).end();
    await recalcOrderTotal(row.salesOrderId);
    res.json({ success: true, id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
