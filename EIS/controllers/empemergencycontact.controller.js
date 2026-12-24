// EIS/controllers/empemergencycontact.controller.js — port of analyticsgen4v5/EISControllers/Empemergencycontact.controller.cs (EmpemergencycontactController).
const Empemergencycontact = require("../models/empemergencycontact.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Empemergencycontact.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Empemergencycontact.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Empemergencycontact.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await Empemergencycontact.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "employeeid")) row.employeeid = input.employeeid;
    if (Object.prototype.hasOwnProperty.call(input, "contactID")) row.contactID = input.contactID;
    if (Object.prototype.hasOwnProperty.call(input, "contactName")) row.contactName = input.contactName;
    if (Object.prototype.hasOwnProperty.call(input, "relationship")) row.relationship = input.relationship;
    if (Object.prototype.hasOwnProperty.call(input, "cellPhone")) row.cellPhone = input.cellPhone;
    if (Object.prototype.hasOwnProperty.call(input, "homePhone")) row.homePhone = input.homePhone;
    if (Object.prototype.hasOwnProperty.call(input, "workPhone")) row.workPhone = input.workPhone;
    if (Object.prototype.hasOwnProperty.call(input, "actionCode")) row.actionCode = input.actionCode;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Empemergencycontact.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
