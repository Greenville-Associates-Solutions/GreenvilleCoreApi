// Security/controllers/syslog.controller.js — port of analyticsgen4v5/SecurityControllers/Z11Syslog.cs (SysLogEndpoints).
const Syslog = require("../models/syslog.model");

exports.getAll = async (req, res) => {
  try {
    const skip = parseInt(req.query.skip, 10) || 0;
    const take = parseInt(req.query.take, 10) || 100;
    res.json(await Syslog.find().sort({ logDate: -1 }).skip(skip).limit(take));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const item = await Syslog.findById(req.params.id);
    if (!item) return res.status(404).end();
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const item = new Syslog({ ...req.body, logDate: req.body.logDate || new Date() });
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const item = await Syslog.findByIdAndUpdate(req.params.id, req.body, { new: true, overwrite: true });
    if (!item) return res.status(404).end();
    res.status(204).end();
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const item = await Syslog.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).end();
    res.status(204).end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
