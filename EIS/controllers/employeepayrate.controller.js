// EIS/controllers/employeepayrate.controller.js — port of analyticsgen4v5/EISControllers/Employeepayrate.controller.cs (EmployeepayrateController).
const Employeepayrate = require("../models/employeepayrate.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Employeepayrate.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Employeepayrate.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Employeepayrate.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await Employeepayrate.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "payrateid")) row.payrateid = input.payrateid;
    if (Object.prototype.hasOwnProperty.call(input, "employeeid")) row.employeeid = input.employeeid;
    if (Object.prototype.hasOwnProperty.call(input, "payFrequency")) row.payFrequency = input.payFrequency;
    if (Object.prototype.hasOwnProperty.call(input, "baseAutoPay")) row.baseAutoPay = input.baseAutoPay;
    if (Object.prototype.hasOwnProperty.call(input, "defaultHours")) row.defaultHours = input.defaultHours;
    if (Object.prototype.hasOwnProperty.call(input, "currentAnnualSalary")) row.currentAnnualSalary = input.currentAnnualSalary;
    if (Object.prototype.hasOwnProperty.call(input, "rateCode")) row.rateCode = input.rateCode;
    if (Object.prototype.hasOwnProperty.call(input, "rateAmount")) row.rateAmount = input.rateAmount;
    if (Object.prototype.hasOwnProperty.call(input, "ratePer")) row.ratePer = input.ratePer;
    if (Object.prototype.hasOwnProperty.call(input, "rateSalary")) row.rateSalary = input.rateSalary;
    if (Object.prototype.hasOwnProperty.call(input, "rateStartDate")) row.rateStartDate = input.rateStartDate;
    if (Object.prototype.hasOwnProperty.call(input, "rateEndDate")) row.rateEndDate = input.rateEndDate;
    if (Object.prototype.hasOwnProperty.call(input, "department")) row.department = input.department;
    if (Object.prototype.hasOwnProperty.call(input, "jobCode")) row.jobCode = input.jobCode;
    if (Object.prototype.hasOwnProperty.call(input, "payGrade")) row.payGrade = input.payGrade;
    if (Object.prototype.hasOwnProperty.call(input, "shift")) row.shift = input.shift;
    if (Object.prototype.hasOwnProperty.call(input, "otherAllocations")) row.otherAllocations = input.otherAllocations;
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
    const row = await Employeepayrate.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
