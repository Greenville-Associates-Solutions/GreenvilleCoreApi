// Business/controllers/taxtableu.controller.js — port of analyticsgen4v5/BusinessControllers/TaxtableU.controller.cs (TaxtableUController).
const TaxtableU = require("../models/taxtableu.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await TaxtableU.find().sort({ _id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await TaxtableU.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await TaxtableU.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const PATCHABLE_FIELDS = ["year", "uscorporateratetop", "uscorporateratemiddle", "uscorporateratelow", "uspersonallow", "uspersonalmiddle", "uspersonalhigh"];

exports.update = async (req, res) => {
  try {
    const existing = await TaxtableU.findById(req.params.id);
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

// BULK UPLOAD: upserts by year - one national row per year.
exports.bulkUpload = async (req, res) => {
  try {
    const input = req.body;
    if (!Array.isArray(input) || input.length === 0) return res.status(400).json({ error: "No rows to upload." });
    const bad = input.filter((r) => !r.year || r.year <= 0);
    if (bad.length > 0) return res.status(400).json({ error: `${bad.length} row(s) are missing year.` });

    let created = 0;
    let updated = 0;
    for (const row of input) {
      const existing = await TaxtableU.findOne({ year: row.year });
      if (existing) {
        existing.uscorporateratetop = row.uscorporateratetop;
        existing.uscorporateratemiddle = row.uscorporateratemiddle;
        existing.uscorporateratelow = row.uscorporateratelow;
        existing.uspersonallow = row.uspersonallow;
        existing.uspersonalmiddle = row.uspersonalmiddle;
        existing.uspersonalhigh = row.uspersonalhigh;
        await existing.save();
        updated++;
      } else {
        await TaxtableU.create(row);
        created++;
      }
    }
    res.json({ created, updated, total: input.length });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await TaxtableU.findByIdAndDelete(req.params.id);
    if (!row) return res.status(404).end();
    res.json({ success: true, id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
