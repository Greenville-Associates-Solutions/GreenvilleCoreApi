// Business/controllers/customerbankaccount.controller.js — port of analyticsgen4v5/BusinessControllers/CustomerBankAccount.controller.cs
// (CustomerBankAccountController).
const CustomerBankAccount = require("../models/customerbankaccount.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await CustomerBankAccount.find().sort({ bankName: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await CustomerBankAccount.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    if (!req.body || !req.body.bankName) return res.status(400).json({ error: "bankName is required." });
    const row = await CustomerBankAccount.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const PATCHABLE_FIELDS = ["bankName", "addressLine1", "city", "state", "postalCode", "stockTicker", "instanceId"];

exports.update = async (req, res) => {
  try {
    const existing = await CustomerBankAccount.findById(req.params.id);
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
    const row = await CustomerBankAccount.findByIdAndDelete(req.params.id);
    if (!row) return res.status(404).end();
    res.json({ success: true, id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
