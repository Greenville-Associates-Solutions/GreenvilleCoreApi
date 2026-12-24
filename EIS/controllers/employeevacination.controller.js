// EIS/controllers/employeevacination.controller.js — port of analyticsgen4v5/EISControllers/Employeevacination.controller.cs (EmployeevacinationController).
const Employeevacination = require("../models/employeevacination.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Employeevacination.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Employeevacination.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Employeevacination.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await Employeevacination.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "employeeID")) row.employeeID = input.employeeID;
    if (Object.prototype.hasOwnProperty.call(input, "bu")) row.bu = input.bu;
    if (Object.prototype.hasOwnProperty.call(input, "instanceid")) row.instanceid = input.instanceid;
    if (Object.prototype.hasOwnProperty.call(input, "vaccinationDate")) row.vaccinationDate = input.vaccinationDate;
    if (Object.prototype.hasOwnProperty.call(input, "vaccinationDescription")) row.vaccinationDescription = input.vaccinationDescription;
    if (Object.prototype.hasOwnProperty.call(input, "providerDetails")) row.providerDetails = input.providerDetails;
    if (Object.prototype.hasOwnProperty.call(input, "expirationDate")) row.expirationDate = input.expirationDate;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Employeevacination.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
