// Security/controllers/userdownloadlog.controller.js — port of analyticsgen4v5/SecurityControllers/Z15Downloadlogs.cs
// (UserDownloadLogEndpoints).
const UserDownloadLog = require("../models/userdownloadlog.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await UserDownloadLog.find().sort({ downloadDateTime: -1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const item = await UserDownloadLog.findById(req.params.id);
    if (!item) return res.status(404).end();
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByUsername = async (req, res) => {
  try {
    const rows = await UserDownloadLog.find({ username: req.params.logUsername }).sort({ downloadDateTime: -1 });
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByApplication = async (req, res) => {
  try {
    const rows = await UserDownloadLog.find({ sourceApplication: req.params.application }).sort({ downloadDateTime: -1 });
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByFile = async (req, res) => {
  try {
    const rows = await UserDownloadLog.find({ fileName: req.params.fileName }).sort({ downloadDateTime: -1 });
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getFailed = async (req, res) => {
  try {
    const rows = await UserDownloadLog.find({ successful: false }).sort({ downloadDateTime: -1 });
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const item = new UserDownloadLog({ ...req.body, downloadDateTime: new Date() });
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const PATCHABLE_FIELDS = [
  "username", "uid", "userEmail", "fileName", "filePath", "fileSizeBytes", "contentType", "sourceApplication",
  "downloadMethod", "userIPAddress", "userLocation", "userAgent", "successful", "failureReason"
];

exports.update = async (req, res) => {
  try {
    const item = await UserDownloadLog.findById(req.params.id);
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
    const item = await UserDownloadLog.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).end();
    res.status(204).end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.statistics = async (req, res) => {
  try {
    const totalDownloads = await UserDownloadLog.countDocuments();
    const successfulDownloads = await UserDownloadLog.countDocuments({ successful: true });
    const failedDownloads = await UserDownloadLog.countDocuments({ successful: false });
    const agg = await UserDownloadLog.aggregate([
      { $match: { successful: true } },
      { $group: { _id: null, total: { $sum: "$fileSizeBytes" } } }
    ]);
    const totalBytesDownloaded = agg.length ? agg[0].total || 0 : 0;

    res.json({ totalDownloads, successfulDownloads, failedDownloads, totalBytesDownloaded });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
