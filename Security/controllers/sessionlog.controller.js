// Security/controllers/sessionlog.controller.js — port of analyticsgen4v5/SecurityControllers/Z6Sessionlog.cs
// (SessionlogEndpoints). PUT only ever updates "description" in the C# source (the rest of the partial-update
// infrastructure there is unused) - matched here on purpose, not an omission.
const Sessionlog = require("../models/sessionlog.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Sessionlog.find());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const item = await Sessionlog.findById(req.params.id);
    if (!item) return res.status(404).end();
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const item = await Sessionlog.create(req.body);
    res.status(201).json({ message: `Created ID:${item._id}` });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const item = await Sessionlog.findById(req.params.id);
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
    const item = await Sessionlog.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).end();
    res.status(204).end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
