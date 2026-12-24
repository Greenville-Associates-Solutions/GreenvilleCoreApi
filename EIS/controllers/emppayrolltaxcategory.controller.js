// EIS/controllers/emppayrolltaxcategory.controller.js — port of analyticsgen4v5/EISControllers/Emppayrolltaxcategory.controller.cs (EmppayrolltaxcategoryController).
const Emppayrolltaxcategory = require("../models/emppayrolltaxcategory.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Emppayrolltaxcategory.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Emppayrolltaxcategory.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Emppayrolltaxcategory.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await Emppayrolltaxcategory.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "employeeid")) row.employeeid = input.employeeid;
    if (Object.prototype.hasOwnProperty.call(input, "taxcatID")) row.taxcatID = input.taxcatID;
    if (Object.prototype.hasOwnProperty.call(input, "stateCode")) row.stateCode = input.stateCode;
    if (Object.prototype.hasOwnProperty.call(input, "stateName")) row.stateName = input.stateName;
    if (Object.prototype.hasOwnProperty.call(input, "taxType")) row.taxType = input.taxType;
    if (Object.prototype.hasOwnProperty.call(input, "filingStatus")) row.filingStatus = input.filingStatus;
    if (Object.prototype.hasOwnProperty.call(input, "startDate")) row.startDate = input.startDate;
    if (Object.prototype.hasOwnProperty.call(input, "endDate")) row.endDate = input.endDate;
    if (Object.prototype.hasOwnProperty.call(input, "primaryExemptions")) row.primaryExemptions = input.primaryExemptions;
    if (Object.prototype.hasOwnProperty.call(input, "additionalExemptions")) row.additionalExemptions = input.additionalExemptions;
    if (Object.prototype.hasOwnProperty.call(input, "additionalAmount")) row.additionalAmount = input.additionalAmount;
    if (Object.prototype.hasOwnProperty.call(input, "percentOfGross")) row.percentOfGross = input.percentOfGross;
    if (Object.prototype.hasOwnProperty.call(input, "isActive")) row.isActive = input.isActive;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Emppayrolltaxcategory.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
