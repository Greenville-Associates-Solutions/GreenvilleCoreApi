// Business/controllers/chartofaccount.controller.js — port of analyticsgen4v5/BusinessControllers/ChartOfAccount.controller.cs
// (ChartOfAccountController).
const ChartOfAccount = require("../models/chartofaccount.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await ChartOfAccount.find().sort({ accountNumber: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await ChartOfAccount.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { accountNumber, accountName, accountType, companyId } = req.body || {};
    if (!accountNumber || !accountName || !accountType) {
      return res.status(400).json({ error: "accountNumber, accountName and accountType are required." });
    }
    if (!companyId) return res.status(400).json({ error: "companyId is required: pick a company." });

    const dup = await ChartOfAccount.findOne({ accountNumber });
    if (dup) return res.status(400).json({ error: `Account number ${accountNumber} is already used.` });

    const row = await ChartOfAccount.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const PATCHABLE_FIELDS = ["accountNumber", "accountName", "accountType", "parentAccountId", "isActive", "description", "companyId", "companyName"];

exports.update = async (req, res) => {
  try {
    const existing = await ChartOfAccount.findById(req.params.id);
    if (!existing) return res.status(404).end();

    if (Object.prototype.hasOwnProperty.call(req.body, "accountNumber") && req.body.accountNumber !== existing.accountNumber) {
      const dup = await ChartOfAccount.findOne({ _id: { $ne: existing._id }, accountNumber: req.body.accountNumber });
      if (dup) return res.status(400).json({ error: `Account number ${req.body.accountNumber} is already used.` });
    }

    for (const field of PATCHABLE_FIELDS) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) existing[field] = req.body[field];
    }
    await existing.save();
    res.json(existing);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await ChartOfAccount.findById(req.params.id);
    if (!row) return res.status(404).end();

    const hasChildren = await ChartOfAccount.exists({ parentAccountId: row._id });
    if (hasChildren) return res.status(400).json({ error: "This account has sub-accounts; reassign or delete them first." });

    await row.deleteOne();
    res.json({ success: true, id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
