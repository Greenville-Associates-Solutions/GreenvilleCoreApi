// Business/controllers/shareholder.controller.js — port of analyticsgen4v5/BusinessControllers/Shareholder.controller.cs (ShareholderController).
const Shareholder = require("../models/shareholder.model");
const ShareholderDetail = require("../models/shareholderdetail.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Shareholder.find().sort({ name: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Shareholder.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    if (!req.body || !req.body.name) return res.status(400).json({ error: "name is required." });
    const row = await Shareholder.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const PATCHABLE_FIELDS = ["name", "addressId", "taxId", "isForeign"];

exports.update = async (req, res) => {
  try {
    const existing = await Shareholder.findById(req.params.id);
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
    const row = await Shareholder.findById(req.params.id);
    if (!row) return res.status(404).end();

    const hasHoldings = await ShareholderDetail.exists({ shareholderId: row._id });
    if (hasHoldings) return res.status(400).json({ error: "This shareholder has holdings on Shareholder Detail; remove them first." });

    await row.deleteOne();
    res.json({ success: true, id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
