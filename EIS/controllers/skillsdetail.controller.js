// EIS/controllers/skillsdetail.controller.js — port of analyticsgen4v5/EISControllers/Skillsdetail.controller.cs (SkillsdetailController).
const Skillsdetail = require("../models/skillsdetail.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Skillsdetail.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Skillsdetail.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Skillsdetail.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await Skillsdetail.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "description")) row.description = input.description;
    if (Object.prototype.hasOwnProperty.call(input, "category")) row.category = input.category;
    if (Object.prototype.hasOwnProperty.call(input, "startdate")) row.startdate = input.startdate;
    if (Object.prototype.hasOwnProperty.call(input, "enddate")) row.enddate = input.enddate;
    if (Object.prototype.hasOwnProperty.call(input, "certauthority")) row.certauthority = input.certauthority;
    if (Object.prototype.hasOwnProperty.call(input, "status")) row.status = input.status;
    if (Object.prototype.hasOwnProperty.call(input, "emplid")) row.emplid = input.emplid;
    if (Object.prototype.hasOwnProperty.call(input, "location")) row.location = input.location;
    if (Object.prototype.hasOwnProperty.call(input, "userid")) row.userid = input.userid;
    if (Object.prototype.hasOwnProperty.call(input, "employee")) row.employee = input.employee;
    if (Object.prototype.hasOwnProperty.call(input, "fullname")) row.fullname = input.fullname;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Skillsdetail.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
