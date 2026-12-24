// Business/controllers/customerasset.controller.js — port of analyticsgen4v5/BusinessControllers/CustomerAssets.cs (CustomerAssetsEndpoints).
const CustomerAsset = require("../models/customerasset.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await CustomerAsset.find());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await CustomerAsset.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByHoldingId = async (req, res) => {
  try {
    res.json(
      await CustomerAsset.find({ customerHoldingId: req.params.customerHoldingsId }).sort({ transactionDate: -1 })
    );
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await CustomerAsset.create(req.body);
    res.status(201).json({ success: true, message: "POST Success", id: row._id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const row = await CustomerAsset.findById(req.params.id);
    if (!row) return res.status(404).end();

    const body = req.body || {};
    for (const field of [
      "customerHoldingId", "ticker", "securityName", "assetType", "totalShares",
      "purchasePrice", "currentPrice", "costBasis", "currentValue", "gainLoss",
      "orderType", "purchaseDate", "transactionDate", "createdDate"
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
    const row = await CustomerAsset.findByIdAndDelete(req.params.id);
    if (!row) return res.status(404).end();
    res.json({ success: true, message: "DELETE Success", id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
