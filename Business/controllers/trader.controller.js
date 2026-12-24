// Business/controllers/trader.controller.js — port of analyticsgen4v5/BusinessControllers/Trader.controller.cs (TraderController).
const Trader = require("../models/trader.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Trader.find());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Trader.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Trader.create(req.body);
    res.json({ success: true, id: row._id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const row = await Trader.findById(req.params.id);
    if (!row) return res.status(404).end();
    for (const field of ["fullName", "staffUserId", "isActive"]) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) row[field] = req.body[field];
    }
    await row.save();
    res.json({ success: true, id: row._id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Trader.findByIdAndDelete(req.params.id);
    if (!row) return res.status(404).end();
    res.json({ success: true, id: row._id, message: "Trader deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
