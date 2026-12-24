// EIS/controllers/hr_pto_transaction.controller.js — port of analyticsgen4v5/EISControllers/HR_PTO_TRANSACTION.controller.cs (HR_PTO_TRANSACTIONController).
const HR_PTO_TRANSACTION = require("../models/hr_pto_transaction.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await HR_PTO_TRANSACTION.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await HR_PTO_TRANSACTION.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await HR_PTO_TRANSACTION.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await HR_PTO_TRANSACTION.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "pTOID")) row.pTOID = input.pTOID;
    if (Object.prototype.hasOwnProperty.call(input, "transactionDate")) row.transactionDate = input.transactionDate;
    if (Object.prototype.hasOwnProperty.call(input, "amount")) row.amount = input.amount;
    if (Object.prototype.hasOwnProperty.call(input, "notes")) row.notes = input.notes;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await HR_PTO_TRANSACTION.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
