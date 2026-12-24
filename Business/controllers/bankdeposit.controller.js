// Business/controllers/bankdeposit.controller.js — port of analyticsgen4v5/BusinessControllers/BankDeposit.controller.cs
// (BankDepositController).
const BankDeposit = require("../models/bankdeposit.model");
const BankDepositCheck = require("../models/bankdepositcheck.model");
const ChartOfAccount = require("../models/chartofaccount.model");
const Batch = require("../../models/Batch");
const { uploadToContainer } = require("../../services/AzureBlobUpload");

// The C# source finds-or-creates a Batchtypes row named "BankDeposit" and stores its numeric id on
// Batch.BatchType. This app's models/Batch.js has no matching Batchtypes collection - batchtype there is just
// a loose Number with nothing to resolve against - so batchtype is left null here rather than inventing an id
// that points at nothing.

const DEPOSITS_CONTAINER = "bankdeposits";
const MAX_CHECKS_PER_DEPOSIT = 10;

exports.getAll = async (req, res) => {
  try {
    res.json(await BankDeposit.find().sort({ depositDate: -1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await BankDeposit.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE (one deposit, no checks - /batch below is the normal entry point)
exports.create = async (req, res) => {
  try {
    const { accountId } = req.body || {};
    if (!accountId) return res.status(400).json({ error: "Bank account is required." });

    const account = await ChartOfAccount.findById(accountId);
    if (!account) return res.status(400).json({ error: `ChartOfAccount ${accountId} doesn't exist.` });

    const row = await BankDeposit.create({ ...req.body, accountName: `${account.accountNumber} ${account.accountName}` });
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// BATCH: the cash deposit plus up to 10 checks, created together with one Batch row (Batchtypes "BankDeposit").
exports.createBatch = async (req, res) => {
  try {
    const { accountId, cashAmount, checks, depositType, depositDate, notes, companyId, companyName } = req.body || {};
    if (!accountId) return res.status(400).json({ error: "Bank account is required." });
    if (cashAmount != null && cashAmount < 0) return res.status(400).json({ error: "Cash amount can't be negative." });

    const checkList = Array.isArray(checks) ? checks : [];
    if (checkList.length > MAX_CHECKS_PER_DEPOSIT) {
      return res.status(400).json({ error: `A deposit can carry at most ${MAX_CHECKS_PER_DEPOSIT} checks.` });
    }
    if (checkList.some((c) => !c.amount || c.amount <= 0)) {
      return res.status(400).json({ error: "Every check needs an amount greater than 0." });
    }
    const cash = cashAmount || 0;
    if (cash <= 0 && checkList.length === 0) {
      return res.status(400).json({ error: "Enter a cash amount, at least one check, or both." });
    }

    const account = await ChartOfAccount.findById(accountId);
    if (!account) return res.status(400).json({ error: `ChartOfAccount ${accountId} doesn't exist.` });

    const finalDepositType = depositType || "BranchCashCheck";
    const checkTotal = checkList.reduce((sum, c) => sum + c.amount, 0);
    const batchLabel = finalDepositType === "StripeMerchantCC" ? "Stripe/Merchant Card Deposit" : "Bank Deposit";
    const now = new Date();

    const batch = await Batch.create({
      batchname: `${batchLabel}: ${account.accountNumber} ${account.accountName} (${checkList.length} check${checkList.length === 1 ? "" : "s"})`,
      batchtype: null,
      batchstart: now,
      batchend: now,
      qty: checkList.length + 1,
      description: `Cash ${cash.toFixed(2)} + ${checkList.length} check${checkList.length === 1 ? "" : "s"} totalling ${checkTotal.toFixed(2)}.`
    });

    const deposit = await BankDeposit.create({
      accountId,
      accountName: `${account.accountNumber} ${account.accountName}`,
      depositType: finalDepositType,
      depositDate,
      cashAmount: cash,
      notes,
      companyId,
      companyName,
      batchId: batch._id
    });

    const checkRows = [];
    for (const c of checkList) {
      checkRows.push(
        await BankDepositCheck.create({
          bankDepositId: deposit._id,
          checkNumber: c.checkNumber,
          payerName: c.payerName,
          customerBankAccountId: c.customerBankAccountId || null,
          amount: c.amount
        })
      );
    }

    res.json({ deposit, checks: checkRows, batch });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const PATCHABLE_FIELDS = ["depositType", "depositDate", "cashAmount", "notes", "companyId", "companyName"];

exports.update = async (req, res) => {
  try {
    const existing = await BankDeposit.findById(req.params.id);
    if (!existing) return res.status(404).end();
    const body = req.body || {};

    if (Object.prototype.hasOwnProperty.call(body, "accountId")) {
      const account = await ChartOfAccount.findById(body.accountId);
      if (!account) return res.status(400).json({ error: `ChartOfAccount ${body.accountId} doesn't exist.` });
      existing.accountId = body.accountId;
      existing.accountName = `${account.accountNumber} ${account.accountName}`;
    }
    if (Object.prototype.hasOwnProperty.call(body, "depositType")) existing.depositType = body.depositType || "BranchCashCheck";
    for (const field of ["depositDate", "cashAmount", "notes", "companyId", "companyName"]) {
      if (Object.prototype.hasOwnProperty.call(body, field)) existing[field] = body[field];
    }

    await existing.save();
    res.json(existing);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE (also removes this deposit's own checks)
exports.remove = async (req, res) => {
  try {
    const row = await BankDeposit.findById(req.params.id);
    if (!row) return res.status(404).end();

    await BankDepositCheck.deleteMany({ bankDepositId: row._id });
    await row.deleteOne();
    res.json({ success: true, id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPLOAD-DEPOSIT: archive the deposit slip PDF to Azure Blob Storage and attach its URL to the record.
exports.uploadDeposit = async (req, res) => {
  try {
    const existing = await BankDeposit.findById(req.params.id);
    if (!existing) return res.status(404).end();
    if (!req.file) return res.status(400).json({ error: "No file uploaded." });

    const url = await uploadToContainer(DEPOSITS_CONTAINER, req.file);
    existing.blobUrl = url;
    await existing.save();

    res.json({ url, fileName: req.file.originalname });
  } catch (err) {
    res.status(err.statusCode || 500).json({ error: err.message });
  }
};
