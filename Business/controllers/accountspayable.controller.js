// Business/controllers/accountspayable.controller.js — port of analyticsgen4v5/BusinessControllers/AccountsPayable.controller.cs
// (AccountsPayableController). vendorId existence isn't checked - Vendor hasn't been ported on this side yet.
const AccountsPayable = require("../models/accountspayable.model");
const { uploadToContainer } = require("../../services/AzureBlobUpload");

const BILLS_CONTAINER = "accountspayablebills";

exports.getAll = async (req, res) => {
  try {
    res.json(await AccountsPayable.find().sort({ dueDate: -1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await AccountsPayable.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { vendorName, invoiceNumber, companyId } = req.body || {};
    if (!vendorName || !invoiceNumber) return res.status(400).json({ error: "vendorName and invoiceNumber are required." });
    if (!companyId) return res.status(400).json({ error: "companyId is required: pick a company." });
    const row = await AccountsPayable.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const PATCHABLE_FIELDS = ["vendorId", "vendorName", "invoiceNumber", "invoiceDate", "dueDate", "amount", "status", "paidDate", "description", "companyId", "companyName"];

exports.update = async (req, res) => {
  try {
    const existing = await AccountsPayable.findById(req.params.id);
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
    const row = await AccountsPayable.findByIdAndDelete(req.params.id);
    if (!row) return res.status(404).end();
    res.json({ success: true, id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPLOAD-BILL: archive the vendor's bill to Azure Blob Storage and attach its URL to the record.
exports.uploadBill = async (req, res) => {
  try {
    const existing = await AccountsPayable.findById(req.params.id);
    if (!existing) return res.status(404).end();
    if (!req.file) return res.status(400).json({ error: "No file uploaded." });

    const url = await uploadToContainer(BILLS_CONTAINER, req.file);
    existing.billBlobUrl = url;
    await existing.save();

    res.json({ url, fileName: req.file.originalname });
  } catch (err) {
    res.status(err.statusCode || 500).json({ error: err.message });
  }
};
