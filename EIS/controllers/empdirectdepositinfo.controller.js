// EIS/controllers/empdirectdepositinfo.controller.js — port of analyticsgen4v5/EISControllers/Empdirectdepositinfo.controller.cs (EmpdirectdepositinfoController).
const Empdirectdepositinfo = require("../models/empdirectdepositinfo.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Empdirectdepositinfo.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Empdirectdepositinfo.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Empdirectdepositinfo.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await Empdirectdepositinfo.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "employeeid")) row.employeeid = input.employeeid;
    if (Object.prototype.hasOwnProperty.call(input, "ddid")) row.ddid = input.ddid;
    if (Object.prototype.hasOwnProperty.call(input, "bankName")) row.bankName = input.bankName;
    if (Object.prototype.hasOwnProperty.call(input, "bankRoutingNumber")) row.bankRoutingNumber = input.bankRoutingNumber;
    if (Object.prototype.hasOwnProperty.call(input, "bankAccountNumber")) row.bankAccountNumber = input.bankAccountNumber;
    if (Object.prototype.hasOwnProperty.call(input, "accountType")) row.accountType = input.accountType;
    if (Object.prototype.hasOwnProperty.call(input, "depositAmount")) row.depositAmount = input.depositAmount;
    if (Object.prototype.hasOwnProperty.call(input, "depositPercent")) row.depositPercent = input.depositPercent;
    if (Object.prototype.hasOwnProperty.call(input, "isPrimary")) row.isPrimary = input.isPrimary;
    if (Object.prototype.hasOwnProperty.call(input, "startDate")) row.startDate = input.startDate;
    if (Object.prototype.hasOwnProperty.call(input, "endDate")) row.endDate = input.endDate;
    if (Object.prototype.hasOwnProperty.call(input, "bu")) row.bu = input.bu;
    if (Object.prototype.hasOwnProperty.call(input, "instanceid")) row.instanceid = input.instanceid;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Empdirectdepositinfo.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
