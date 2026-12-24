// EIS/controllers/hrinterview.controller.js — port of analyticsgen4v5/EISControllers/HRInterview.controller.cs (HRInterviewController).
const HRInterview = require("../models/hrinterview.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await HRInterview.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await HRInterview.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await HRInterview.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await HRInterview.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "applicationID")) row.applicationID = input.applicationID;
    if (Object.prototype.hasOwnProperty.call(input, "manager1ReviewEmployeeID")) row.manager1ReviewEmployeeID = input.manager1ReviewEmployeeID;
    if (Object.prototype.hasOwnProperty.call(input, "manager2ReviewEmployeeID")) row.manager2ReviewEmployeeID = input.manager2ReviewEmployeeID;
    if (Object.prototype.hasOwnProperty.call(input, "interviewNotes")) row.interviewNotes = input.interviewNotes;
    if (Object.prototype.hasOwnProperty.call(input, "secondInterviewRequired")) row.secondInterviewRequired = input.secondInterviewRequired;
    if (Object.prototype.hasOwnProperty.call(input, "firstInterviewDate")) row.firstInterviewDate = input.firstInterviewDate;
    if (Object.prototype.hasOwnProperty.call(input, "firstRescheduledDate")) row.firstRescheduledDate = input.firstRescheduledDate;
    if (Object.prototype.hasOwnProperty.call(input, "firstRescheduledApprovedDate")) row.firstRescheduledApprovedDate = input.firstRescheduledApprovedDate;
    if (Object.prototype.hasOwnProperty.call(input, "secondInterviewDate")) row.secondInterviewDate = input.secondInterviewDate;
    if (Object.prototype.hasOwnProperty.call(input, "noShowNoCall")) row.noShowNoCall = input.noShowNoCall;
    if (Object.prototype.hasOwnProperty.call(input, "setForOnboarding")) row.setForOnboarding = input.setForOnboarding;
    if (Object.prototype.hasOwnProperty.call(input, "onboardingID")) row.onboardingID = input.onboardingID;
    if (Object.prototype.hasOwnProperty.call(input, "fullname")) row.fullname = input.fullname;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await HRInterview.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
