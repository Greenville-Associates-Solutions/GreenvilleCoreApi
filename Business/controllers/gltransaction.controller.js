// Business/controllers/gltransaction.controller.js — port of analyticsgen4v5/BusinessControllers/GLTransaction.controller.cs (GLTransactionController).
const GLTransaction = require("../models/gltransaction.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await GLTransaction.find().sort({ year: -1, month: -1, _id: -1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await GLTransaction.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE: a fresh entry, always posted clean (isChanged false, changeDate null) regardless of what's sent.
exports.create = async (req, res) => {
  try {
    const { year, month, accountId, companyId } = req.body || {};
    if (!year || year < 1900 || !month || month < 1 || month > 12 || !accountId) {
      return res.status(400).json({ error: "year, month (1-12) and accountId are required." });
    }
    if (!companyId) return res.status(400).json({ error: "companyId is required: pick a company." });

    const row = await GLTransaction.create({ ...req.body, isChanged: false, changeDate: null });
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const PATCHABLE_FIELDS = ["year", "month", "accountId", "subAccountId", "amount", "description", "companyId", "companyName"];

// UPDATE: the "special" path - isChanged/changeDate are stamped unconditionally, never taken from the body.
exports.update = async (req, res) => {
  try {
    const existing = await GLTransaction.findById(req.params.id);
    if (!existing) return res.status(404).end();

    for (const field of PATCHABLE_FIELDS) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) existing[field] = req.body[field];
    }
    existing.isChanged = true;
    existing.changeDate = new Date();

    await existing.save();
    res.json(existing);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await GLTransaction.findByIdAndDelete(req.params.id);
    if (!row) return res.status(404).end();
    res.json({ success: true, id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
