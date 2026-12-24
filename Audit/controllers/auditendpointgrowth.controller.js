// Audit/controllers/auditendpointgrowth.controller.js — port of analyticsgen4v5/Audit/auditendpointgrowth.controller.cs
// (AuditEndpointGrowthController). Soft delete via the global SoftDeleteDate field (auditDates plugin).
const AuditEndpointGrowth = require("../models/auditendpointgrowth.model");

exports.getAll = async (req, res) => {
  try {
    let page = parseInt(req.query.page, 10);
    let pageSize = parseInt(req.query.pageSize, 10);
    page = !page || page < 1 ? 1 : page;
    pageSize = !pageSize || pageSize < 1 ? 50 : Math.min(pageSize, 200);

    const filter = { SoftDeleteDate: null };
    const totalCount = await AuditEndpointGrowth.countDocuments(filter);
    const items = await AuditEndpointGrowth.find(filter)
      .sort({ snapshotDate: -1, _id: -1 })
      .skip((page - 1) * pageSize)
      .limit(pageSize);

    res.json({ totalCount, page, pageSize, items });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const item = await AuditEndpointGrowth.findOne({ _id: req.params.id, SoftDeleteDate: null });
    if (!item) return res.status(404).end();
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    if (!req.body || !req.body.apiName || !String(req.body.apiName).trim()) {
      return res.status(400).json({ error: "apiName is required." });
    }
    const item = new AuditEndpointGrowth(req.body);
    item.publicId = require("crypto").randomUUID();
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const item = await AuditEndpointGrowth.findOne({ _id: req.params.id, SoftDeleteDate: null });
    if (!item) return res.status(404).end();

    for (const field of ["apiName", "snapshotDate", "endpointCount", "newEndpointsAdded", "applicationVersion"]) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) item[field] = req.body[field];
    }
    await item.save();
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const item = await AuditEndpointGrowth.findOne({ _id: req.params.id, SoftDeleteDate: null });
    if (!item) return res.status(404).end();
    item.SoftDeleteDate = new Date();
    await item.save();
    res.json({ message: "AuditEndpointGrowth soft deleted.", id: item._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
