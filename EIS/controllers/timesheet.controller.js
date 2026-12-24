// EIS/controllers/timesheet.controller.js — port of analyticsgen4v5/EISControllers/Timesheet.controller.cs (TimesheetController).
const Timesheet = require("../models/timesheet.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Timesheet.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Timesheet.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Timesheet.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await Timesheet.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "employeeId")) row.employeeId = input.employeeId;
    if (Object.prototype.hasOwnProperty.call(input, "identityId")) row.identityId = input.identityId;
    if (Object.prototype.hasOwnProperty.call(input, "mondayHours")) row.mondayHours = input.mondayHours;
    if (Object.prototype.hasOwnProperty.call(input, "mondayDescription")) row.mondayDescription = input.mondayDescription;
    if (Object.prototype.hasOwnProperty.call(input, "tuesdayHours")) row.tuesdayHours = input.tuesdayHours;
    if (Object.prototype.hasOwnProperty.call(input, "tuesdayDescription")) row.tuesdayDescription = input.tuesdayDescription;
    if (Object.prototype.hasOwnProperty.call(input, "wednesdayHours")) row.wednesdayHours = input.wednesdayHours;
    if (Object.prototype.hasOwnProperty.call(input, "wednesdayDescription")) row.wednesdayDescription = input.wednesdayDescription;
    if (Object.prototype.hasOwnProperty.call(input, "thursdayHours")) row.thursdayHours = input.thursdayHours;
    if (Object.prototype.hasOwnProperty.call(input, "thursdayDescription")) row.thursdayDescription = input.thursdayDescription;
    if (Object.prototype.hasOwnProperty.call(input, "fridayHours")) row.fridayHours = input.fridayHours;
    if (Object.prototype.hasOwnProperty.call(input, "fridayDescription")) row.fridayDescription = input.fridayDescription;
    if (Object.prototype.hasOwnProperty.call(input, "saturdayHours")) row.saturdayHours = input.saturdayHours;
    if (Object.prototype.hasOwnProperty.call(input, "saturdayDescription")) row.saturdayDescription = input.saturdayDescription;
    if (Object.prototype.hasOwnProperty.call(input, "sundayHours")) row.sundayHours = input.sundayHours;
    if (Object.prototype.hasOwnProperty.call(input, "sundayDescription")) row.sundayDescription = input.sundayDescription;
    if (Object.prototype.hasOwnProperty.call(input, "totalHours")) row.totalHours = input.totalHours;
    if (Object.prototype.hasOwnProperty.call(input, "totalComments")) row.totalComments = input.totalComments;
    if (Object.prototype.hasOwnProperty.call(input, "weekStartDate")) row.weekStartDate = input.weekStartDate;
    if (Object.prototype.hasOwnProperty.call(input, "createdAt")) row.createdAt = input.createdAt;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Timesheet.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
