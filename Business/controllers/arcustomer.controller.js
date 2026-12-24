// Business/controllers/arcustomer.controller.js — port of analyticsgen4v5/BusinessControllers/AccountsReceivable.controller.cs's ArCustomerController.
const ArCustomer = require("../models/arcustomer.model");
const AccountsReceivable = require("../models/accountsreceivable.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await ArCustomer.find().sort({ customerName: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await ArCustomer.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { customerName, companyId } = req.body || {};
    if (!customerName) return res.status(400).json({ error: "customerName is required." });
    if (!companyId) return res.status(400).json({ error: "companyId is required: pick a company." });
    const row = await ArCustomer.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const PATCHABLE_FIELDS = ["customerName", "addressLine1", "city", "state", "postalCode", "isActive", "companyId", "companyName"];

exports.update = async (req, res) => {
  try {
    const existing = await ArCustomer.findById(req.params.id);
    if (!existing) return res.status(404).end();
    for (const field of PATCHABLE_FIELDS) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) existing[field] = req.body[field];
    }
    await existing.save();
    res.json(existing);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await ArCustomer.findById(req.params.id);
    if (!row) return res.status(404).end();

    const hasInvoices = await AccountsReceivable.exists({ customerId: row._id });
    if (hasInvoices) return res.status(400).json({ error: "This customer has accounts receivable invoices; remove them first." });

    await row.deleteOne();
    res.json({ success: true, id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
