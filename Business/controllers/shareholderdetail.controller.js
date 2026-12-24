// Business/controllers/shareholderdetail.controller.js — port of analyticsgen4v5/BusinessControllers/ShareholderDetail.controller.cs (ShareholderDetailController).
const ShareholderDetail = require("../models/shareholderdetail.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await ShareholderDetail.find().sort({ year: -1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByCompany = async (req, res) => {
  try {
    const rows = await ShareholderDetail.find({ companyId: req.params.companyId }).sort({ year: -1 });
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await ShareholderDetail.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { companyId, shareholderId, year } = req.body || {};
    if (!companyId || !shareholderId || !year || year < 1900) {
      return res.status(400).json({ error: "companyId, shareholderId and year are required." });
    }

    const dup = await ShareholderDetail.findOne({ companyId, shareholderId, year });
    if (dup) return res.status(400).json({ error: "This shareholder already has a holding for this company and year." });

    const row = await ShareholderDetail.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const existing = await ShareholderDetail.findById(req.params.id);
    if (!existing) return res.status(404).end();
    const body = req.body || {};

    const companyId = Object.prototype.hasOwnProperty.call(body, "companyId") ? body.companyId : existing.companyId;
    const shareholderId = Object.prototype.hasOwnProperty.call(body, "shareholderId") ? body.shareholderId : existing.shareholderId;
    const year = Object.prototype.hasOwnProperty.call(body, "year") ? body.year : existing.year;
    if (["companyId", "shareholderId", "year"].some((f) => Object.prototype.hasOwnProperty.call(body, f))) {
      const dup = await ShareholderDetail.findOne({ _id: { $ne: existing._id }, companyId, shareholderId, year });
      if (dup) return res.status(400).json({ error: "This shareholder already has a holding for this company and year." });
    }

    for (const field of ["companyId", "companyName", "shareholderId", "year", "sharesOwned"]) {
      if (Object.prototype.hasOwnProperty.call(body, field)) existing[field] = body[field];
    }
    await existing.save();
    res.json(existing);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await ShareholderDetail.findByIdAndDelete(req.params.id);
    if (!row) return res.status(404).end();
    res.json({ success: true, id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
