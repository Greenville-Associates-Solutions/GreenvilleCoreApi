// Business/controllers/salesinvoice.controller.js — port of analyticsgen4v5/BusinessControllers/SalesInvoice.controller.cs
// (SalesInvoiceController). customerId existence isn't checked - ArCustomer hasn't been ported on this side yet.
const SalesInvoice = require("../models/salesinvoice.model");
const SalesInvoiceLine = require("../models/salesinvoiceline.model");
const SalesOrder = require("../models/salesorder.model");
const ChartOfAccount = require("../models/chartofaccount.model");
const GLTransaction = require("../models/gltransaction.model");

// "Consulting Revenue" (AccountNumber 4010) - found by number first since that's the stable key; created on
// the fly if the seed hasn't run on this database yet.
async function consultingRevenueAccountId() {
  let acct = await ChartOfAccount.findOne({ accountNumber: "4010" }) || await ChartOfAccount.findOne({ accountName: "Consulting Revenue" });
  if (acct) return acct._id;
  acct = await ChartOfAccount.create({
    accountNumber: "4010", accountName: "Consulting Revenue", accountType: "Revenue",
    description: "Consulting services revenue", isActive: true
  });
  return acct._id;
}

exports.getAll = async (req, res) => {
  try {
    res.json(await SalesInvoice.find().sort({ _id: -1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await SalesInvoice.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE - if salesOrderId is given, the order is marked Invoiced.
exports.create = async (req, res) => {
  try {
    const { invoiceNumber, customerId, salesOrderId } = req.body || {};
    if (!invoiceNumber || !customerId) return res.status(400).json({ error: "invoiceNumber and customerId are required." });

    const dup = await SalesInvoice.findOne({ invoiceNumber });
    if (dup) return res.status(400).json({ error: `Invoice number ${invoiceNumber} is already used.` });

    if (salesOrderId) {
      const order = await SalesOrder.findById(salesOrderId);
      if (!order) return res.status(400).json({ error: `SalesOrder ${salesOrderId} doesn't exist.` });
      order.status = "Invoiced";
      await order.save();
    }

    const row = await SalesInvoice.create({ ...req.body, totalAmount: 0, status: "Draft", glTransactionId: null });
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const PATCHABLE_FIELDS = ["invoiceNumber", "invoiceDate", "dueDate", "customerId", "notes", "companyId", "companyName"];

exports.update = async (req, res) => {
  try {
    const existing = await SalesInvoice.findById(req.params.id);
    if (!existing) return res.status(404).end();
    const body = req.body || {};

    if (Object.prototype.hasOwnProperty.call(body, "invoiceNumber") && body.invoiceNumber.toLowerCase() !== existing.invoiceNumber.toLowerCase()) {
      const dup = await SalesInvoice.findOne({ _id: { $ne: existing._id }, invoiceNumber: body.invoiceNumber });
      if (dup) return res.status(400).json({ error: `Invoice number ${body.invoiceNumber} is already used.` });
    }

    for (const field of PATCHABLE_FIELDS) {
      if (Object.prototype.hasOwnProperty.call(body, field)) existing[field] = body[field];
    }
    // status, totalAmount, salesOrderId and glTransactionId are never editable here

    await existing.save();
    res.json(existing);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// POST post/:id - consolidates totalAmount into the General Ledger as one Consulting Revenue entry.
exports.post = async (req, res) => {
  try {
    const invoice = await SalesInvoice.findById(req.params.id);
    if (!invoice) return res.status(404).end();
    if (invoice.glTransactionId) return res.status(400).json({ error: "This invoice is already posted to the General Ledger." });
    if (invoice.totalAmount <= 0) return res.status(400).json({ error: "Nothing to post: this invoice has no line items yet." });

    const postDate = invoice.invoiceDate || new Date();
    const accountId = await consultingRevenueAccountId();
    const gl = await GLTransaction.create({
      year: postDate.getFullYear(),
      month: postDate.getMonth() + 1,
      accountId,
      amount: invoice.totalAmount,
      description: `Sales invoice ${invoice.invoiceNumber}`,
      companyId: invoice.companyId,
      companyName: invoice.companyName,
      isChanged: false,
      changeDate: null
    });

    invoice.glTransactionId = gl._id;
    invoice.status = "Posted";
    await invoice.save();

    res.json(invoice);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await SalesInvoice.findById(req.params.id);
    if (!row) return res.status(404).end();
    if (row.glTransactionId) return res.status(400).json({ error: "This invoice is already posted to the General Ledger and can't be deleted." });

    const hasLines = await SalesInvoiceLine.exists({ salesInvoiceId: row._id });
    if (hasLines) return res.status(400).json({ error: "Remove this invoice's line items first." });

    await row.deleteOne();
    res.json({ success: true, id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
