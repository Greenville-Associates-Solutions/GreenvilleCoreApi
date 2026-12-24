// Business/controllers/taxtablestate.controller.js — port of analyticsgen4v5/BusinessControllers/TaxtableState.controller.cs (TaxtableStateController).
const TaxtableState = require("../models/taxtablestate.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await TaxtableState.find().sort({ _id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await TaxtableState.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await TaxtableState.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const PATCHABLE_FIELDS = ["state", "year", "corporateTaxRate", "individualTaxRate", "salesTaxRate"];

exports.update = async (req, res) => {
  try {
    const existing = await TaxtableState.findById(req.params.id);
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

// BULK UPLOAD: upserts by (state, year) so re-uploading a correction never duplicates a row.
exports.bulkUpload = async (req, res) => {
  try {
    const input = req.body;
    if (!Array.isArray(input) || input.length === 0) return res.status(400).json({ error: "No rows to upload." });
    const bad = input.filter((r) => !r.state || !r.year || r.year <= 0);
    if (bad.length > 0) return res.status(400).json({ error: `${bad.length} row(s) are missing state or year.` });

    let created = 0;
    let updated = 0;
    for (const row of input) {
      const existing = await TaxtableState.findOne({ state: new RegExp(`^${row.state}$`, "i"), year: row.year });
      if (existing) {
        existing.corporateTaxRate = row.corporateTaxRate;
        existing.individualTaxRate = row.individualTaxRate;
        existing.salesTaxRate = row.salesTaxRate;
        await existing.save();
        updated++;
      } else {
        await TaxtableState.create({
          state: row.state, year: row.year, corporateTaxRate: row.corporateTaxRate,
          individualTaxRate: row.individualTaxRate, salesTaxRate: row.salesTaxRate
        });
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
    const row = await TaxtableState.findByIdAndDelete(req.params.id);
    if (!row) return res.status(404).end();
    res.json({ success: true, id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
