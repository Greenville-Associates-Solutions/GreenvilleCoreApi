// Business/controllers/analyst.controller.js — port of analyticsgen4v5/BusinessControllers/Analyst.controller.cs (AnalystController).
const Analyst = require("../models/analyst.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Analyst.find().sort({ fullName: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Analyst.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Analyst.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const row = await Analyst.findById(req.params.id);
    if (!row) return res.status(404).end();
    for (const field of ["staffUserId", "fullName", "isActive"]) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) row[field] = req.body[field];
    }
    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Analyst.findByIdAndDelete(req.params.id);
    if (!row) return res.status(404).end();
    res.json({ success: true, message: "Analyst deleted", id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
