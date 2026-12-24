// Security/controllers/learnlog.controller.js — port of analyticsgen4v5/SecurityControllers/Z10LearnLog.cs
// (LearnLogEndpoints). PUT applies whichever of the 13 fields are present in the body (the C# source's
// BusinessApi.Has check per field) - a real partial update, unlike Sessionlog/Superuserlog/Useraction.
const Learnlog = require("../models/learnlog.model");

const PATCHABLE_FIELDS = [
  "description", "category", "startdate", "enddate", "certauthority", "status", "userid",
  "employeeidasint", "employeeid", "employee", "learningmodulesid", "cataloguesku", "fullname", "emplid"
];

exports.getAll = async (req, res) => {
  try {
    res.json(await Learnlog.find());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const item = await Learnlog.findById(req.params.id);
    if (!item) return res.status(404).end();
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const item = new Learnlog(req.body);
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const item = await Learnlog.findById(req.params.id);
    if (!item) return res.status(404).end();
    for (const field of PATCHABLE_FIELDS) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) item[field] = req.body[field];
    }
    await item.save();
    res.status(204).end();
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const item = await Learnlog.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).end();
    res.status(204).end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
