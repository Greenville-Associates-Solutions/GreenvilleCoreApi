// Business/controllers/salesinvoiceline.controller.js — port of analyticsgen4v5/BusinessControllers/SalesInvoiceLine.controller.cs
// (SalesInvoiceLineController). productId existence/productName snapshot isn't checked - ConsultingProduct
// hasn't been ported on this side yet.
const SalesInvoiceLine = require("../models/salesinvoiceline.model");
const SalesInvoice = require("../models/salesinvoice.model");

async function recalcInvoiceTotal(salesInvoiceId) {
  const invoice = await SalesInvoice.findById(salesInvoiceId);
  if (!invoice) return;
  const agg = await SalesInvoiceLine.aggregate([
    { $match: { salesInvoiceId: invoice._id } },
    { $group: { _id: null, total: { $sum: "$extendedPrice" } } }
  ]);
  invoice.totalAmount = agg.length ? agg[0].total : 0;
  await invoice.save();
}

exports.getAll = async (req, res) => {
  try {
    res.json(await SalesInvoiceLine.find().sort({ _id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByInvoice = async (req, res) => {
  try {
    const rows = await SalesInvoiceLine.find({ salesInvoiceId: req.params.salesInvoiceId }).sort({ _id: 1 });
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await SalesInvoiceLine.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { salesInvoiceId, productId, quantity, unitPrice } = req.body || {};
    if (!salesInvoiceId || !productId) return res.status(400).json({ error: "salesInvoiceId and productId are required." });

    const invoice = await SalesInvoice.findById(salesInvoiceId);
    if (!invoice) return res.status(400).json({ error: `SalesInvoice ${salesInvoiceId} doesn't exist.` });
    if (invoice.glTransactionId) return res.status(400).json({ error: "This invoice is already posted to the General Ledger." });

    const row = await SalesInvoiceLine.create({
      ...req.body,
      extendedPrice: (quantity ?? 1) * (unitPrice ?? 0)
    });
    await recalcInvoiceTotal(salesInvoiceId);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const existing = await SalesInvoiceLine.findById(req.params.id);
    if (!existing) return res.status(404).end();

    const invoice = await SalesInvoice.findById(existing.salesInvoiceId);
    if (invoice?.glTransactionId) return res.status(400).json({ error: "This invoice is already posted to the General Ledger." });

    const body = req.body || {};
    for (const field of ["productId", "productName", "quantity", "unitPrice", "notes"]) {
      if (Object.prototype.hasOwnProperty.call(body, field)) existing[field] = body[field];
    }
    existing.extendedPrice = existing.quantity * existing.unitPrice;

    await existing.save();
    await recalcInvoiceTotal(existing.salesInvoiceId);
    res.json(existing);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await SalesInvoiceLine.findById(req.params.id);
    if (!row) return res.status(404).end();

    const invoice = await SalesInvoice.findById(row.salesInvoiceId);
    if (invoice?.glTransactionId) return res.status(400).json({ error: "This invoice is already posted to the General Ledger." });

    const salesInvoiceId = row.salesInvoiceId;
    await row.deleteOne();
    await recalcInvoiceTotal(salesInvoiceId);
    res.json({ success: true, id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
