// Business/controllers/investmentproposal.controller.js — port of analyticsgen4v5/BusinessControllers/InvestmentProposals.cs (InvestmentProposalEndpoints).
const InvestmentProposal = require("../models/investmentproposal.model");
const InvestmentProposalStock = require("../models/investmentproposalstock.model");

const BASE_ROUTE = "/api/InvestmentProposals";

function stockResponse(s) {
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

async function toResponse(p) {
  const stocks = await InvestmentProposalStock.find({ investmentProposalId: p._id });
  return {
    id: p._id,
    customerId: p.customerId,
    analystId: p.analystId,
    status: p.status,
    targetInvestment: p.targetInvestment,
    analystNotes: p.analystNotes,
    customerDecisionNotes: p.customerDecisionNotes,
    createdAt: p.createdAt,
    submittedAt: p.submittedAt,
    acceptedAt: p.acceptedAt,
    rejectedAt: p.rejectedAt,
    ordersCreatedAt: p.ordersCreatedAt,
    version: p.version,
    stocks: stocks.map(stockResponse)
  };
}

exports.help = (req, res) => {
  res.json({
    controller: "InvestmentProposal",
    endpoints: [
      `GET    ${BASE_ROUTE}/{apiusername}/{apipassword}/{token}`,
      `GET    ${BASE_ROUTE}/{id}/{apiusername}/{apipassword}/{token}`,
      `GET    ${BASE_ROUTE}/customer/{customerId}/{apiusername}/{apipassword}/{token}`,
      `GET    ${BASE_ROUTE}/analyst/{analystId}/{apiusername}/{apipassword}/{token}`,
      `POST   ${BASE_ROUTE}/{apiusername}/{apipassword}/{token}`,
      `PUT    ${BASE_ROUTE}/{id}/{apiusername}/{apipassword}/{token}`,
      `DELETE ${BASE_ROUTE}/{id}/{apiusername}/{apipassword}/{token}`
    ]
  });
};

exports.getAll = async (req, res) => {
  try {
    const proposals = await InvestmentProposal.find().sort({ createdAt: -1 });
    res.json(await Promise.all(proposals.map(toResponse)));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await InvestmentProposal.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(await toResponse(row));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByCustomer = async (req, res) => {
  try {
    const proposals = await InvestmentProposal.find({ customerId: Number(req.params.customerId) }).sort({ createdAt: -1 });
    res.json(await Promise.all(proposals.map(toResponse)));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByAnalyst = async (req, res) => {
  try {
    const proposals = await InvestmentProposal.find({ analystId: req.params.analystId }).sort({ createdAt: -1 });
    res.json(await Promise.all(proposals.map(toResponse)));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Stocks may be included in the body (as `stocks`) and are created alongside the proposal.
exports.create = async (req, res) => {
  try {
    const body = req.body || {};
    const { stocks, ...proposalFields } = body;

    const row = await InvestmentProposal.create({
      ...proposalFields,
      status: proposalFields.status && proposalFields.status.trim() ? proposalFields.status : "Draft",
      createdAt: new Date(),
      version: 1
    });

    let stockCount = 0;
    if (Array.isArray(stocks) && stocks.length > 0) {
      const toInsert = stocks.map((s) => ({ ...s, investmentProposalId: row._id }));
      await InvestmentProposalStock.insertMany(toInsert);
      stockCount = toInsert.length;
    }

    res.status(201).json({ success: true, message: "POST Success", id: row._id, stockCount });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Updates the proposal only - use the InvestmentProposalStock controller to change stocks.
exports.update = async (req, res) => {
  try {
    const proposal = await InvestmentProposal.findById(req.params.id);
    if (!proposal) return res.status(404).end();

    const input = req.body || {};

    if (input.version != null && input.version !== proposal.version) {
      return res.status(409).json({
        success: false,
        message: "Proposal was changed by someone else. Reload and try again.",
        id: req.params.id,
        currentVersion: proposal.version
      });
    }

    for (const field of [
      "customerId", "analystId", "status", "targetInvestment", "analystNotes",
      "customerDecisionNotes", "submittedAt", "acceptedAt", "rejectedAt", "ordersCreatedAt"
    ]) {
      if (input[field] != null) proposal[field] = input[field];
    }

    proposal.version += 1;

    await proposal.save();

    res.json({ success: true, message: "PUT Success", id: proposal._id, version: proposal.version });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Also deletes the proposal's stocks.
exports.remove = async (req, res) => {
  try {
    const proposal = await InvestmentProposal.findById(req.params.id);
    if (!proposal) return res.status(404).end();

    const { deletedCount } = await InvestmentProposalStock.deleteMany({ investmentProposalId: proposal._id });
    await InvestmentProposal.findByIdAndDelete(proposal._id);

    res.json({ success: true, message: "DELETE Success", id: proposal._id, stocksDeleted: deletedCount });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
