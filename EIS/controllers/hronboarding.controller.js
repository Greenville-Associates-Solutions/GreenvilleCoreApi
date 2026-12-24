// EIS/controllers/hronboarding.controller.js — port of analyticsgen4v5/EISControllers/HROnboarding.controller.cs (HROnboardingController).
const HROnboarding = require("../models/hronboarding.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await HROnboarding.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await HROnboarding.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await HROnboarding.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await HROnboarding.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "applicationID")) row.applicationID = input.applicationID;
    if (Object.prototype.hasOwnProperty.call(input, "assignedEmployeeID")) row.assignedEmployeeID = input.assignedEmployeeID;
    if (Object.prototype.hasOwnProperty.call(input, "everifyTransactionID")) row.everifyTransactionID = input.everifyTransactionID;
    if (Object.prototype.hasOwnProperty.call(input, "streetAddress")) row.streetAddress = input.streetAddress;
    if (Object.prototype.hasOwnProperty.call(input, "city")) row.city = input.city;
    if (Object.prototype.hasOwnProperty.call(input, "state")) row.state = input.state;
    if (Object.prototype.hasOwnProperty.call(input, "zipCode")) row.zipCode = input.zipCode;
    if (Object.prototype.hasOwnProperty.call(input, "country")) row.country = input.country;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await HROnboarding.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
