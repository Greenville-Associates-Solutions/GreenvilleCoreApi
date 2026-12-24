// Business/controllers/accountsreceivable.controller.js — port of analyticsgen4v5/BusinessControllers/AccountsReceivable.controller.cs's AccountsReceivableController.
const AccountsReceivable = require("../models/accountsreceivable.model");
const ArCustomer = require("../models/arcustomer.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await AccountsReceivable.find().sort({ dueDate: -1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await AccountsReceivable.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { invoiceNumber, companyId, customerId } = req.body || {};
    if (!invoiceNumber) return res.status(400).json({ error: "invoiceNumber is required." });
    if (!companyId) return res.status(400).json({ error: "companyId is required: pick a company." });

    const customerExists = await ArCustomer.exists({ _id: customerId });
    if (!customerExists) return res.status(400).json({ error: `No ArCustomer with id ${customerId}.` });

    const row = await AccountsReceivable.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const PATCHABLE_FIELDS = ["customerId", "invoiceNumber", "invoiceDate", "dueDate", "amount", "status", "paidDate", "description", "companyId", "companyName"];

exports.update = async (req, res) => {
  try {
    const existing = await AccountsReceivable.findById(req.params.id);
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
    const row = await AccountsReceivable.findByIdAndDelete(req.params.id);
    if (!row) return res.status(404).end();
    res.json({ success: true, id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
