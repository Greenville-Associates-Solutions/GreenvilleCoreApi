// Business/controllers/sectorselection.controller.js — port of analyticsgen4v5/BusinessControllers/SectorSelectionsProposals.cs (SectorSelectionsController).
const SectorSelection = require("../models/sectorselection.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await SectorSelection.find().sort({ _id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await SectorSelection.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await SectorSelection.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const row = await SectorSelection.findById(req.params.id);
    if (!row) return res.status(404).end();

    const body = req.body || {};
    for (const field of ["sectorsSummaryId", "analystId", "customerId", "selectedAt"]) {
      if (Object.prototype.hasOwnProperty.call(body, field)) row[field] = body[field];
    }

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await SectorSelection.findByIdAndDelete(req.params.id);
    if (!row) return res.status(404).end();
    res.json({ success: true, id: row._id, message: "SectorSelection deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
