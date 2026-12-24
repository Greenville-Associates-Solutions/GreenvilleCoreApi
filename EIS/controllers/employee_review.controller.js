// EIS/controllers/employee_review.controller.js — port of analyticsgen4v5/EISControllers/Employee_review.controller.cs (Employee_reviewController).
const Employee_review = require("../models/employee_review.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Employee_review.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Employee_review.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Employee_review.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await Employee_review.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "employeefullname")) row.employeefullname = input.employeefullname;
    if (Object.prototype.hasOwnProperty.call(input, "reviewdate")) row.reviewdate = input.reviewdate;
    if (Object.prototype.hasOwnProperty.call(input, "reviewgivendate")) row.reviewgivendate = input.reviewgivendate;
    if (Object.prototype.hasOwnProperty.call(input, "reviewdetails")) row.reviewdetails = input.reviewdetails;
    if (Object.prototype.hasOwnProperty.call(input, "calendaryear")) row.calendaryear = input.calendaryear;
    if (Object.prototype.hasOwnProperty.call(input, "notesondelivery")) row.notesondelivery = input.notesondelivery;
    if (Object.prototype.hasOwnProperty.call(input, "reviewurl")) row.reviewurl = input.reviewurl;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Employee_review.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
