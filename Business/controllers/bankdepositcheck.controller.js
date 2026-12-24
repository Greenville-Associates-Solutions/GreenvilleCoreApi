// Business/controllers/bankdepositcheck.controller.js — port of analyticsgen4v5/BusinessControllers/BankDepositCheck.controller.cs
// (BankDepositCheckController). The 10-check cap lives in bankdeposit.controller.js's createBatch - this
// controller's own create stays unlimited so a single check can still be added, edited or re-uploaded later.
const BankDepositCheck = require("../models/bankdepositcheck.model");
const BankDeposit = require("../models/bankdeposit.model");
const { uploadToContainer } = require("../../services/AzureBlobUpload");

const CHECKS_CONTAINER = "bankdepositchecks";

exports.getAll = async (req, res) => {
  try {
    const filter = {};
    if (req.query.bankDepositId) filter.bankDepositId = req.query.bankDepositId;
    res.json(await BankDepositCheck.find(filter).sort({ _id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await BankDepositCheck.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { bankDepositId, amount } = req.body || {};
    if (!bankDepositId) return res.status(400).json({ error: "bankDepositId is required." });
    if (!amount || amount <= 0) return res.status(400).json({ error: "Amount must be greater than 0." });

    const deposit = await BankDeposit.findById(bankDepositId);
    if (!deposit) return res.status(400).json({ error: `BankDeposit ${bankDepositId} doesn't exist.` });

    const existingCount = await BankDepositCheck.countDocuments({ bankDepositId });
    if (existingCount >= 10) return res.status(400).json({ error: "This deposit already carries 10 checks - the most a batch can hold." });

    const row = await BankDepositCheck.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const PATCHABLE_FIELDS = ["checkNumber", "payerName", "customerBankAccountId", "amount"];

exports.update = async (req, res) => {
  try {
    const existing = await BankDepositCheck.findById(req.params.id);
    if (!existing) return res.status(404).end();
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
    const row = await BankDepositCheck.findByIdAndDelete(req.params.id);
    if (!row) return res.status(404).end();
    res.json({ success: true, id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPLOAD-CHECK: archive this check's own PDF to Azure Blob Storage and attach its URL to the record.
exports.uploadCheck = async (req, res) => {
  try {
    const existing = await BankDepositCheck.findById(req.params.id);
    if (!existing) return res.status(404).end();
    if (!req.file) return res.status(400).json({ error: "No file uploaded." });

    const url = await uploadToContainer(CHECKS_CONTAINER, req.file);
    existing.blobUrl = url;
    await existing.save();

    res.json({ url, fileName: req.file.originalname });
  } catch (err) {
    res.status(err.statusCode || 500).json({ error: err.message });
  }
};
