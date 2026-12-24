// EIS/controllers/empdocument.controller.js — port of analyticsgen4v5/EISControllers/Empdocument.controller.cs (EmpdocumentController).
const Empdocument = require("../models/empdocument.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Empdocument.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Empdocument.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Empdocument.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await Empdocument.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "documentid")) row.documentid = input.documentid;
    if (Object.prototype.hasOwnProperty.call(input, "employeeID")) row.employeeID = input.employeeID;
    if (Object.prototype.hasOwnProperty.call(input, "bu")) row.bu = input.bu;
    if (Object.prototype.hasOwnProperty.call(input, "instanceid")) row.instanceid = input.instanceid;
    if (Object.prototype.hasOwnProperty.call(input, "documentType")) row.documentType = input.documentType;
    if (Object.prototype.hasOwnProperty.call(input, "documentCategory")) row.documentCategory = input.documentCategory;
    if (Object.prototype.hasOwnProperty.call(input, "documentName")) row.documentName = input.documentName;
    if (Object.prototype.hasOwnProperty.call(input, "documentVersion")) row.documentVersion = input.documentVersion;
    if (Object.prototype.hasOwnProperty.call(input, "documentDate")) row.documentDate = input.documentDate;
    if (Object.prototype.hasOwnProperty.call(input, "notes")) row.notes = input.notes;
    if (Object.prototype.hasOwnProperty.call(input, "actionCode")) row.actionCode = input.actionCode;
    if (Object.prototype.hasOwnProperty.call(input, "documenturl")) row.documenturl = input.documenturl;
    if (Object.prototype.hasOwnProperty.call(input, "documenturl2")) row.documenturl2 = input.documenturl2;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Empdocument.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
