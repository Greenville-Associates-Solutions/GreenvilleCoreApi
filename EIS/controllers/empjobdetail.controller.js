// EIS/controllers/empjobdetail.controller.js — port of analyticsgen4v5/EISControllers/Empjobdetail.controller.cs (EmpjobdetailController).
const Empjobdetail = require("../models/empjobdetail.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Empjobdetail.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Empjobdetail.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Empjobdetail.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await Empjobdetail.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "empid")) row.empid = input.empid;
    if (Object.prototype.hasOwnProperty.call(input, "bu")) row.bu = input.bu;
    if (Object.prototype.hasOwnProperty.call(input, "siteid")) row.siteid = input.siteid;
    if (Object.prototype.hasOwnProperty.call(input, "department")) row.department = input.department;
    if (Object.prototype.hasOwnProperty.call(input, "pay")) row.pay = input.pay;
    if (Object.prototype.hasOwnProperty.call(input, "payGroup")) row.payGroup = input.payGroup;
    if (Object.prototype.hasOwnProperty.call(input, "clockBadgeNumber")) row.clockBadgeNumber = input.clockBadgeNumber;
    if (Object.prototype.hasOwnProperty.call(input, "tipped")) row.tipped = input.tipped;
    if (Object.prototype.hasOwnProperty.call(input, "position")) row.position = input.position;
    if (Object.prototype.hasOwnProperty.call(input, "jobTitle")) row.jobTitle = input.jobTitle;
    if (Object.prototype.hasOwnProperty.call(input, "positionCode")) row.positionCode = input.positionCode;
    if (Object.prototype.hasOwnProperty.call(input, "jobCode")) row.jobCode = input.jobCode;
    if (Object.prototype.hasOwnProperty.call(input, "supervisor")) row.supervisor = input.supervisor;
    if (Object.prototype.hasOwnProperty.call(input, "eEOClass")) row.eEOClass = input.eEOClass;
    if (Object.prototype.hasOwnProperty.call(input, "workComp")) row.workComp = input.workComp;
    if (Object.prototype.hasOwnProperty.call(input, "unionAffiliation")) row.unionAffiliation = input.unionAffiliation;
    if (Object.prototype.hasOwnProperty.call(input, "applicationDate")) row.applicationDate = input.applicationDate;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Empjobdetail.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
