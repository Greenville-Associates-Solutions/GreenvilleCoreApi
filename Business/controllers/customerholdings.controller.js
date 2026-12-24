// Business/controllers/customerholdings.controller.js — port of analyticsgen4v5/BusinessControllers/CustomerHoldings.cs (CustomerHoldingsEndpoints).
const CustomerHoldings = require("../models/customerholdings.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await CustomerHoldings.find());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await CustomerHoldings.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByCustomerId = async (req, res) => {
  try {
    const customerId = Number(req.params.customerId);
    res.json(await CustomerHoldings.find({ customerId }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await CustomerHoldings.create(req.body);
    res.status(201).json({ success: true, message: "POST Success", id: row._id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const row = await CustomerHoldings.findById(req.params.id);
    if (!row) return res.status(404).end();

    const body = req.body || {};
    for (const field of [
      "customerId", "portfolioName", "totalMarketValue", "totalCostBasis",
      "totalGainLoss", "assetCount", "createdDate", "lastUpdated"
    ]) {
      if (Object.prototype.hasOwnProperty.call(body, field)) row[field] = body[field];
    }

    await row.save();
    res.json({ success: true, message: "PUT Success", id: row._id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await CustomerHoldings.findByIdAndDelete(req.params.id);
    if (!row) return res.status(404).end();
    res.json({ success: true, message: "DELETE Success", id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
