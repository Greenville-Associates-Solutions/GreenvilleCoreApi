// EIS/controllers/hrapplication.controller.js — port of analyticsgen4v5/EISControllers/HRApplication.controller.cs (HRApplicationController).
const HRApplication = require("../models/hrapplication.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await HRApplication.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await HRApplication.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await HRApplication.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await HRApplication.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "firstName")) row.firstName = input.firstName;
    if (Object.prototype.hasOwnProperty.call(input, "lastName")) row.lastName = input.lastName;
    if (Object.prototype.hasOwnProperty.call(input, "email")) row.email = input.email;
    if (Object.prototype.hasOwnProperty.call(input, "cellPhone")) row.cellPhone = input.cellPhone;
    if (Object.prototype.hasOwnProperty.call(input, "homePhone")) row.homePhone = input.homePhone;
    if (Object.prototype.hasOwnProperty.call(input, "streetAddress")) row.streetAddress = input.streetAddress;
    if (Object.prototype.hasOwnProperty.call(input, "city")) row.city = input.city;
    if (Object.prototype.hasOwnProperty.call(input, "state")) row.state = input.state;
    if (Object.prototype.hasOwnProperty.call(input, "zipCode")) row.zipCode = input.zipCode;
    if (Object.prototype.hasOwnProperty.call(input, "country")) row.country = input.country;
    if (Object.prototype.hasOwnProperty.call(input, "linkedInURL")) row.linkedInURL = input.linkedInURL;
    if (Object.prototype.hasOwnProperty.call(input, "resumeBlobURL")) row.resumeBlobURL = input.resumeBlobURL;
    if (Object.prototype.hasOwnProperty.call(input, "resume")) row.resume = input.resume;
    if (Object.prototype.hasOwnProperty.call(input, "sSN")) row.sSN = input.sSN;
    if (Object.prototype.hasOwnProperty.call(input, "prohibitedFromFutureActions")) row.prohibitedFromFutureActions = input.prohibitedFromFutureActions;
    if (Object.prototype.hasOwnProperty.call(input, "applicationDate")) row.applicationDate = input.applicationDate;
    if (Object.prototype.hasOwnProperty.call(input, "applicationStatus")) row.applicationStatus = input.applicationStatus;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await HRApplication.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
