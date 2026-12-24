// Business/controllers/allstock.controller.js — port of analyticsgen4v5/BusinessControllers/Allstocks.cs (AllstockEndpoints).
const Allstock = require("../models/allstock.model");

const PATCHABLE_FIELDS = [
  "userId", "instance", "region", "company", "ticker", "sector", "selected", "source",
  "price2016", "price2017", "price2018", "price2019", "price2020", "price2021", "price2022", "price2023", "price2024", "price2025", "price2026",
  "div2016", "div2017", "div2018", "div2019", "div2020", "div2021", "div2022", "div2023", "div2024", "div2025", "div2026",
  "avgdividend", "totaldividends", "priceStart", "priceEnd", "change", "totalreturn", "totalreturnover10",
  "shares500", "totalspend", "fiveyearequityproj", "fiveyeardivproj", "totalfiveyearview"
];

exports.getAll = async (req, res) => {
  try {
    res.json(await Allstock.find());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const stock = await Allstock.findById(req.params.id);
    if (!stock) return res.status(404).end();
    res.json(stock);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const stock = await Allstock.create(req.body);
    res.status(201).json({ success: true, message: "POST Success", id: stock._id });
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
    const rows = await Allstock.insertMany(inputs);
    res.json({ success: true, message: `${rows.length} stocks inserted.`, count: rows.length });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const stock = await Allstock.findById(req.params.id);
    if (!stock) return res.status(404).json({ error: `Allstock ${req.params.id} not found` });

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
    const stock = await Allstock.findByIdAndDelete(req.params.id);
    if (!stock) return res.status(404).end();
    res.json({ success: true, message: "DELETE Success", id: stock._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
