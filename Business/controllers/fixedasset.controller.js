// Business/controllers/fixedasset.controller.js — port of analyticsgen4v5/BusinessControllers/FixedAsset.controller.cs (FixedAssetController).
const FixedAsset = require("../models/fixedasset.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await FixedAsset.find().sort({ _id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await FixedAsset.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { serialNumber, description, vendor, companyId } = req.body || {};
    if (!serialNumber || !description || !vendor) {
      return res.status(400).json({ error: "serialNumber, description and vendor are required." });
    }
    if (!companyId) return res.status(400).json({ error: "companyId is required: pick a company." });

    const dup = await FixedAsset.findOne({ serialNumber });
    if (dup) return res.status(400).json({ error: `Serial number ${serialNumber} is already used.` });

    const row = await FixedAsset.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const PATCHABLE_FIELDS = ["serialNumber", "description", "vendor", "depreciationPeriodMonths", "acquiredDate", "isActive", "companyId", "companyName"];

exports.update = async (req, res) => {
  try {
    const existing = await FixedAsset.findById(req.params.id);
    if (!existing) return res.status(404).end();

    if (Object.prototype.hasOwnProperty.call(req.body, "serialNumber") && req.body.serialNumber.toLowerCase() !== existing.serialNumber.toLowerCase()) {
      const dup = await FixedAsset.findOne({ _id: { $ne: existing._id }, serialNumber: req.body.serialNumber });
      if (dup) return res.status(400).json({ error: `Serial number ${req.body.serialNumber} is already used.` });
    }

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
    const row = await FixedAsset.findByIdAndDelete(req.params.id);
    if (!row) return res.status(404).end();
    res.json({ success: true, id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
