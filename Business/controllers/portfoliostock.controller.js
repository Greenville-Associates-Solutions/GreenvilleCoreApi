// Business/controllers/portfoliostock.controller.js — port of analyticsgen4v5/BusinessControllers/PortfolioStocksController.cs (PortfolioStockController).
const PortfolioStock = require("../models/portfoliostock.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await PortfolioStock.find().sort({ companyName: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await PortfolioStock.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await PortfolioStock.create(req.body);
    res.status(201).json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const row = await PortfolioStock.findById(req.params.id);
    if (!row) return res.status(404).end();

    const body = req.body || {};
    for (const field of [
      "instance", "region", "ticker", "portfolioId", "companyName",
      "shares", "previousDayPrice", "previousDayDate", "stockTargetInvestment"
    ]) {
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
    const row = await PortfolioStock.findByIdAndDelete(req.params.id);
    if (!row) return res.status(404).end();
    res.json({ success: true, message: "PortfolioStock deleted", id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
