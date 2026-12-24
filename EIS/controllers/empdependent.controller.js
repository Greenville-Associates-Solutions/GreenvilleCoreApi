// EIS/controllers/empdependent.controller.js — port of analyticsgen4v5/EISControllers/Empdependent.controller.cs (EmpdependentController).
const Empdependent = require("../models/empdependent.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Empdependent.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Empdependent.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Empdependent.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await Empdependent.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "employeeID")) row.employeeID = input.employeeID;
    if (Object.prototype.hasOwnProperty.call(input, "dependentID")) row.dependentID = input.dependentID;
    if (Object.prototype.hasOwnProperty.call(input, "firstName")) row.firstName = input.firstName;
    if (Object.prototype.hasOwnProperty.call(input, "middleName")) row.middleName = input.middleName;
    if (Object.prototype.hasOwnProperty.call(input, "lastName")) row.lastName = input.lastName;
    if (Object.prototype.hasOwnProperty.call(input, "relationship")) row.relationship = input.relationship;
    if (Object.prototype.hasOwnProperty.call(input, "gender")) row.gender = input.gender;
    if (Object.prototype.hasOwnProperty.call(input, "address1")) row.address1 = input.address1;
    if (Object.prototype.hasOwnProperty.call(input, "address2")) row.address2 = input.address2;
    if (Object.prototype.hasOwnProperty.call(input, "city")) row.city = input.city;
    if (Object.prototype.hasOwnProperty.call(input, "state")) row.state = input.state;
    if (Object.prototype.hasOwnProperty.call(input, "zip")) row.zip = input.zip;
    if (Object.prototype.hasOwnProperty.call(input, "country")) row.country = input.country;
    if (Object.prototype.hasOwnProperty.call(input, "sSN")) row.sSN = input.sSN;
    if (Object.prototype.hasOwnProperty.call(input, "birthDate")) row.birthDate = input.birthDate;
    if (Object.prototype.hasOwnProperty.call(input, "telephone")) row.telephone = input.telephone;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Empdependent.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
