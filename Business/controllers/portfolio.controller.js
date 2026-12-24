// Business/controllers/portfolio.controller.js — port of analyticsgen4v5/BusinessControllers/Portfolios.cs (PortfolioEndpoints).
const Portfolio = require("../models/portfolio.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Portfolio.find());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Portfolio.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByUserId = async (req, res) => {
  try {
    res.json(await Portfolio.find({ userId: req.params.userid }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Portfolio.create(req.body);
    res.status(201).json({ success: true, message: "POST Success", id: row._id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const row = await Portfolio.findById(req.params.id);
    if (!row) return res.status(404).end();

    const body = req.body || {};
    if (Object.prototype.hasOwnProperty.call(body, "userId")) row.userId = body.userId;
    if (Object.prototype.hasOwnProperty.call(body, "portfolioTargetInvestment")) row.portfolioTargetInvestment = body.portfolioTargetInvestment;

    await row.save();
    res.json({ success: true, message: "PUT Success", id: row._id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Portfolio.findByIdAndDelete(req.params.id);
    if (!row) return res.status(404).end();
    res.json({ success: true, message: "DELETE Success", id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
