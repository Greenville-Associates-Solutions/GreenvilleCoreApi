// Security/controllers/userprofilelog.controller.js — port of analyticsgen4v5/SecurityControllers/Z14Userprofilelog.cs
// (UserProfileLogEndpoints).
const UserProfileLog = require("../models/userprofilelog.model");

exports.getAll = async (req, res) => {
  try {
    const skip = parseInt(req.query.skip, 10) || 0;
    const take = parseInt(req.query.take, 10) || 100;
    res.json(await UserProfileLog.find().sort({ dateCreated: -1 }).skip(skip).limit(take));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const item = await UserProfileLog.findById(req.params.id);
    if (!item) return res.status(404).end();
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByUserId = async (req, res) => {
  try {
    const uid = parseInt(req.params.uid, 10);
    const skip = parseInt(req.query.skip, 10) || 0;
    const take = parseInt(req.query.take, 10) || 100;
    res.json(await UserProfileLog.find({ uid }).sort({ dateCreated: -1 }).skip(skip).limit(take));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const item = new UserProfileLog({ ...req.body, dateCreated: req.body.dateCreated || new Date() });
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const item = await UserProfileLog.findByIdAndUpdate(req.params.id, req.body, { new: true, overwrite: true });
    if (!item) return res.status(404).end();
    res.status(204).end();
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const item = await UserProfileLog.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).end();
    res.status(204).end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
