// EIS/controllers/emppayrolldeduction.controller.js — port of analyticsgen4v5/EISControllers/Emppayrolldeduction.controller.cs (EmppayrolldeductionController).
const Emppayrolldeduction = require("../models/emppayrolldeduction.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Emppayrolldeduction.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Emppayrolldeduction.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Emppayrolldeduction.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await Emppayrolldeduction.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "employeeid")) row.employeeid = input.employeeid;
    if (Object.prototype.hasOwnProperty.call(input, "deductionid")) row.deductionid = input.deductionid;
    if (Object.prototype.hasOwnProperty.call(input, "deductionType")) row.deductionType = input.deductionType;
    if (Object.prototype.hasOwnProperty.call(input, "deductionCode")) row.deductionCode = input.deductionCode;
    if (Object.prototype.hasOwnProperty.call(input, "deductionAmount")) row.deductionAmount = input.deductionAmount;
    if (Object.prototype.hasOwnProperty.call(input, "deductionPercent")) row.deductionPercent = input.deductionPercent;
    if (Object.prototype.hasOwnProperty.call(input, "isPreTax")) row.isPreTax = input.isPreTax;
    if (Object.prototype.hasOwnProperty.call(input, "startDate")) row.startDate = input.startDate;
    if (Object.prototype.hasOwnProperty.call(input, "endDate")) row.endDate = input.endDate;
    if (Object.prototype.hasOwnProperty.call(input, "isActive")) row.isActive = input.isActive;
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
    const row = await Emppayrolldeduction.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
