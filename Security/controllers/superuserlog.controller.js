// Security/controllers/superuserlog.controller.js — port of analyticsgen4v5/SecurityControllers/Z7SuperuserLogs.cs
// (SuperuserlogEndpoints). PUT only ever updates "description", same as Sessionlog's controller - matched on
// purpose, not an omission.
const Superuserlog = require("../models/superuserlog.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Superuserlog.find());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const item = await Superuserlog.findById(req.params.id);
    if (!item) return res.status(404).end();
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const item = await Superuserlog.create(req.body);
    res.status(201).json({ message: `Created ID:${item._id}` });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const item = await Superuserlog.findById(req.params.id);
    if (!item) return res.status(404).end();
    if (req.body.description !== undefined && req.body.description !== null) item.description = req.body.description;
    await item.save();
    res.status(202).json({ message: `Updated ID:${item._id}` });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const item = await Superuserlog.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).end();
    res.status(204).end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
