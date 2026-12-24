// Business/controllers/bankstatement.controller.js — port of analyticsgen4v5/BusinessControllers/BankStatement.controller.cs
// (BankStatementController).
const BankStatement = require("../models/bankstatement.model");
const ChartOfAccount = require("../models/chartofaccount.model");
const { uploadToContainer } = require("../../services/AzureBlobUpload");

const STATEMENTS_CONTAINER = "bankstatements";

exports.getAll = async (req, res) => {
  try {
    res.json(await BankStatement.find().sort({ year: -1, month: -1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await BankStatement.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { accountId, year, month } = req.body || {};
    if (!accountId || !year || !month || month < 1 || month > 12) {
      return res.status(400).json({ error: "Account, year and month (1-12) are required." });
    }

    const account = await ChartOfAccount.findById(accountId);
    if (!account) return res.status(400).json({ error: `ChartOfAccount ${accountId} doesn't exist.` });

    const dup = await BankStatement.findOne({ accountId, year, month });
    if (dup) return res.status(400).json({ error: "A statement for this account, year and month already exists." });

    const row = await BankStatement.create({ ...req.body, accountName: `${account.accountNumber} ${account.accountName}` });
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// BULK: multiple months for one account/year in one request - creates one row per item, skipping any that
// already exist for that (account, year, month). No PDFs here - those are archived afterward per created row.
exports.bulk = async (req, res) => {
  try {
    const input = req.body;
    if (!Array.isArray(input) || input.length === 0) return res.status(400).json({ error: "No rows to add." });
    const bad = input.filter((r) => !r.accountId || !r.year || !r.month || r.month < 1 || r.month > 12);
    if (bad.length > 0) return res.status(400).json({ error: `${bad.length} row(s) are missing account, year or a valid month.` });

    const accountIds = [...new Set(input.map((r) => r.accountId))];
    const accounts = await ChartOfAccount.find({ _id: { $in: accountIds } });
    const missing = accountIds.filter((id) => !accounts.some((a) => String(a._id) === String(id)));
    if (missing.length > 0) return res.status(400).json({ error: `ChartOfAccount ${missing.join(", ")} doesn't exist.` });

    const years = [...new Set(input.map((r) => r.year))];
    const existing = await BankStatement.find({ accountId: { $in: accountIds }, year: { $in: years } });

    const created = [];
    const skipped = [];
    for (const row of input) {
      const already = existing.some((x) => String(x.accountId) === String(row.accountId) && x.year === row.year && x.month === row.month);
      if (already) {
        skipped.push(`${row.year}-${String(row.month).padStart(2, "0")}`);
        continue;
      }
      const account = accounts.find((a) => String(a._id) === String(row.accountId));
      const created_row = await BankStatement.create({ ...row, accountName: `${account.accountNumber} ${account.accountName}` });
      created.push(created_row);
    }

    res.json({ rows: created, skipped });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const PATCHABLE_FIELDS = ["year", "month", "statementDate", "notes", "companyId", "companyName"];

exports.update = async (req, res) => {
  try {
    const existing = await BankStatement.findById(req.params.id);
    if (!existing) return res.status(404).end();
    const body = req.body || {};

    if (Object.prototype.hasOwnProperty.call(body, "accountId")) {
      const account = await ChartOfAccount.findById(body.accountId);
      if (!account) return res.status(400).json({ error: `ChartOfAccount ${body.accountId} doesn't exist.` });
      existing.accountId = body.accountId;
      existing.accountName = `${account.accountNumber} ${account.accountName}`;
    }
    for (const field of PATCHABLE_FIELDS) {
      if (Object.prototype.hasOwnProperty.call(body, field)) existing[field] = body[field];
    }

    await existing.save();
    res.json(existing);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await BankStatement.findByIdAndDelete(req.params.id);
    if (!row) return res.status(404).end();
    res.json({ success: true, id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPLOAD-STATEMENT: archive the statement PDF to Azure Blob Storage and attach its URL to the record.
exports.uploadStatement = async (req, res) => {
  try {
    const existing = await BankStatement.findById(req.params.id);
    if (!existing) return res.status(404).end();
    if (!req.file) return res.status(400).json({ error: "No file uploaded." });

    const url = await uploadToContainer(STATEMENTS_CONTAINER, req.file);
    existing.blobUrl = url;
    await existing.save();

    res.json({ url, fileName: req.file.originalname });
  } catch (err) {
    res.status(err.statusCode || 500).json({ error: err.message });
  }
};
