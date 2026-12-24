// Business/controllers/investmentproposalstock.controller.js — port of analyticsgen4v5/BusinessControllers/InvestmentProposalStocks.cs (InvestmentProposalStockEndpoints).
const InvestmentProposalStock = require("../models/investmentproposalstock.model");
const InvestmentProposal = require("../models/investmentproposal.model");

const BASE_ROUTE = "/api/InvestmentProposalStocks";

function toResponse(s) {
  return {
    id: s._id,
    investmentProposalId: s.investmentProposalId,
    ticker: s.ticker,
    companyName: s.companyName,
    targetInvestment: s.targetInvestment,
    proposedQuantity: s.proposedQuantity,
    referencePrice: s.referencePrice,
    referencePriceAt: s.referencePriceAt,
    analystRationale: s.analystRationale
  };
}

function proposalNotFound(res, proposalId) {
  return res.status(400).json({ success: false, message: `InvestmentProposal ${proposalId} does not exist.` });
}

exports.help = (req, res) => {
  res.json({
    controller: "InvestmentProposalStock",
    endpoints: [
      `GET    ${BASE_ROUTE}/{apiusername}/{apipassword}/{token}`,
      `GET    ${BASE_ROUTE}/{id}/{apiusername}/{apipassword}/{token}`,
      `GET    ${BASE_ROUTE}/proposal/{proposalId}/{apiusername}/{apipassword}/{token}`,
      `POST   ${BASE_ROUTE}/{apiusername}/{apipassword}/{token}`,
      `POST   ${BASE_ROUTE}/bulk/{apiusername}/{apipassword}/{token}`,
      `PUT    ${BASE_ROUTE}/{id}/{apiusername}/{apipassword}/{token}`,
      `DELETE ${BASE_ROUTE}/{id}/{apiusername}/{apipassword}/{token}`
    ]
  });
};

exports.getAll = async (req, res) => {
  try {
    res.json((await InvestmentProposalStock.find()).map(toResponse));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await InvestmentProposalStock.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(toResponse(row));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByProposal = async (req, res) => {
  try {
    const rows = await InvestmentProposalStock.find({ investmentProposalId: req.params.proposalId }).sort({ ticker: 1 });
    res.json(rows.map(toResponse));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const body = req.body || {};
    if (!body.ticker || !String(body.ticker).trim()) {
      return res.status(400).json({ success: false, message: "Ticker is required." });
    }

    if (!(await InvestmentProposal.exists({ _id: body.investmentProposalId }))) {
      return proposalNotFound(res, body.investmentProposalId);
    }

    const row = await InvestmentProposalStock.create(body);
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

    if (inputs.some((s) => !s.ticker || !String(s.ticker).trim())) {
      return res.status(400).json({ success: false, message: "Every record needs a Ticker." });
    }

    const proposalIds = [...new Set(inputs.map((s) => String(s.investmentProposalId)))];
    const existing = await InvestmentProposal.find({ _id: { $in: proposalIds } }).select("_id");
    const existingIds = new Set(existing.map((p) => String(p._id)));
    const missing = proposalIds.filter((id) => !existingIds.has(id));

    if (missing.length > 0) {
      return res.status(400).json({ success: false, message: "Some InvestmentProposalIds do not exist.", missingProposalIds: missing });
    }

    const rows = await InvestmentProposalStock.insertMany(inputs);

    res.json({ success: true, message: `${rows.length} proposal stocks inserted.`, count: rows.length, ids: rows.map((r) => r._id) });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const stock = await InvestmentProposalStock.findById(req.params.id);
    if (!stock) return res.status(404).end();

    const input = req.body || {};

    if (input.investmentProposalId != null && !(await InvestmentProposal.exists({ _id: input.investmentProposalId }))) {
      return proposalNotFound(res, input.investmentProposalId);
    }

    if (input.investmentProposalId != null) stock.investmentProposalId = input.investmentProposalId;
    if (input.ticker && String(input.ticker).trim()) stock.ticker = input.ticker;
    if (input.companyName != null) stock.companyName = input.companyName;
    if (input.targetInvestment != null) stock.targetInvestment = input.targetInvestment;
    if (input.proposedQuantity != null) stock.proposedQuantity = input.proposedQuantity;
    if (input.referencePrice != null) stock.referencePrice = input.referencePrice;
    if (input.referencePriceAt != null) stock.referencePriceAt = input.referencePriceAt;
    if (input.analystRationale != null) stock.analystRationale = input.analystRationale;

    await stock.save();

    res.json({ success: true, message: "PUT Success", id: stock._id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await InvestmentProposalStock.findByIdAndDelete(req.params.id);
    if (!row) return res.status(404).end();
    res.json({ success: true, message: "DELETE Success", id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
