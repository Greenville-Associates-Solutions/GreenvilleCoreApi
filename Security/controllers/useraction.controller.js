// Security/controllers/useraction.controller.js — port of analyticsgen4v5/SecurityControllers/Z8Useraction.cs
// (UseractionEndpoints). PUT only ever applies "description" even though the C# source's BusinessApi.TryRead
// parses the whole body - matched on purpose, not an omission.
const Useraction = require("../models/useraction.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Useraction.find());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const item = await Useraction.findById(req.params.id);
    if (!item) return res.status(404).end();
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const item = await Useraction.create(req.body);
    res.status(201).json({ message: `Created ID:${item._id}` });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const item = await Useraction.findById(req.params.id);
    if (!item) return res.status(404).end();
    if (Object.prototype.hasOwnProperty.call(req.body, "description")) item.description = req.body.description;
    await item.save();
    res.status(202).json({ message: `Updated ID:${item._id}` });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const item = await Useraction.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).end();
    res.status(204).end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
