// Business/controllers/sectorssummary.controller.js — port of analyticsgen4v5/BusinessControllers/SectorsSummaries.cs (SectorssummaryEndpoints).
const Sectorssummary = require("../models/sectorssummary.model");

const BASE_ROUTE = "/api/Sectorsummaries";

exports.help = (req, res) => {
  res.json({
    controller: "Sectorssummary",
    endpoints: [
      `GET    ${BASE_ROUTE}/{apiusername}/{apipassword}/{token}`,
      `GET    ${BASE_ROUTE}/{id}/{apiusername}/{apipassword}/{token}`,
      `POST   ${BASE_ROUTE}/{apiusername}/{apipassword}/{token}`,
      `POST   ${BASE_ROUTE}/bulk/{apiusername}/{apipassword}/{token}`,
      `PUT    ${BASE_ROUTE}/{id}/{apiusername}/{apipassword}/{token}`,
      `DELETE ${BASE_ROUTE}/{id}/{apiusername}/{apipassword}/{token}`
    ]
  });
};

exports.getAll = async (req, res) => {
  try {
    res.json(await Sectorssummary.find());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Sectorssummary.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Sectorssummary.create(req.body);
    res.status(201).json({ success: true, message: "POST Success", id: row._id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.createBulk = async (req, res) => {
  try {
    const inputs = req.body;
    if (!Array.isArray(inputs) || inputs.length === 0) {
      return res.status(400).json({ success: false, message: "No records supplied." });
    }

    const rows = await Sectorssummary.insertMany(inputs);
    res.json({ success: true, message: `${rows.length} sector summaries inserted.`, count: rows.length });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const summary = await Sectorssummary.findById(req.params.id);
    if (!summary) return res.status(404).end();

    const body = req.body || {};
    for (const field of [
      "company", "ticker", "sector", "selected",
      "avgdividend", "totaldividends", "priceStart", "priceEnd", "change",
      "totalreturn", "totalreturnover10", "shares500", "totalspend",
      "fiveyearequityproj", "fiveyeardivproj", "totalfiveyearview"
    ]) {
      if (Object.prototype.hasOwnProperty.call(body, field)) summary[field] = body[field];
    }

    await summary.save();

    res.json({ success: true, message: "PUT Success", id: summary._id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Sectorssummary.findByIdAndDelete(req.params.id);
    if (!row) return res.status(404).end();
    res.json({ success: true, message: "DELETE Success", id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
