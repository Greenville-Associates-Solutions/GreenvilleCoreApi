// EIS/controllers/hr_pto.controller.js — port of analyticsgen4v5/EISControllers/HR_PTO.controller.cs (HR_PTOController).
const HR_PTO = require("../models/hr_pto.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await HR_PTO.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await HR_PTO.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await HR_PTO.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await HR_PTO.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "employeeID")) row.employeeID = input.employeeID;
    if (Object.prototype.hasOwnProperty.call(input, "description")) row.description = input.description;
    if (Object.prototype.hasOwnProperty.call(input, "startingBalance")) row.startingBalance = input.startingBalance;
    if (Object.prototype.hasOwnProperty.call(input, "currentBalance")) row.currentBalance = input.currentBalance;
    if (Object.prototype.hasOwnProperty.call(input, "calendarYear")) row.calendarYear = input.calendarYear;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await HR_PTO.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
