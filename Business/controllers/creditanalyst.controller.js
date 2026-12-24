// Business/controllers/creditanalyst.controller.js — port of analyticsgen4v5/BusinessControllers/CreditAnalyst.controller.cs
// (CreditAnalystController).
const CreditAnalyst = require("../models/creditanalyst.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await CreditAnalyst.find().sort({ fullName: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await CreditAnalyst.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await CreditAnalyst.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const PATCHABLE_FIELDS = ["staffUserId", "fullName", "email", "phone", "isActive", "address1", "address2", "city", "state", "zip", "county", "country"];

exports.update = async (req, res) => {
  try {
    const existing = await CreditAnalyst.findById(req.params.id);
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
    const row = await CreditAnalyst.findByIdAndDelete(req.params.id);
    if (!row) return res.status(404).end();
    res.json({ success: true, id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
