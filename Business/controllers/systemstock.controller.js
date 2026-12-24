// Business/controllers/systemstock.controller.js — port of analyticsgen4v5/BusinessControllers/SystemStocks.cs (SystemStocksEndpoints).
const SystemStock = require("../models/systemstock.model");

const PATCHABLE_FIELDS = [
  "ticker", "companyName", "country", "primaryExchange", "secondaryExchange", "company", "sector", "selected", "source",
  "price2016", "price2017", "price2018", "price2019", "price2020", "price2021", "price2022", "price2023", "price2024", "price2025", "price2026",
  "div2016", "div2017", "div2018", "div2019", "div2020", "div2021", "div2022", "div2023", "div2024", "div2025", "div2026",
  "avgdividend", "totaldividends", "priceStart", "priceEnd", "change", "totalreturn", "totalreturnover10",
  "shares500", "totalspend", "fiveyearequityproj", "fiveyeardivproj", "totalfiveyearview"
];

exports.getAll = async (req, res) => {
  try {
    res.json(await SystemStock.find());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const stock = await SystemStock.findById(req.params.id);
    if (!stock) return res.status(404).end();
    res.json(stock);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createBulk = async (req, res) => {
  try {
    const inputs = req.body;
    if (!Array.isArray(inputs) || inputs.length === 0) {
      return res.status(400).json({ success: false, message: "No stocks provided." });
    }
    const rows = await SystemStock.insertMany(inputs);
    res.status(201).json({ success: true, message: "POST Success", count: rows.length, ids: rows.map((r) => r._id) });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const stock = await SystemStock.findById(req.params.id);
    if (!stock) return res.status(404).end();

    for (const field of PATCHABLE_FIELDS) {
      if (req.body[field] !== undefined && req.body[field] !== null) stock[field] = req.body[field];
    }
    await stock.save();
    res.json({ success: true, message: "PUT Success", id: stock._id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const stock = await SystemStock.findByIdAndDelete(req.params.id);
    if (!stock) return res.status(404).end();
    res.json({ success: true, message: "DELETE Success", id: stock._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
