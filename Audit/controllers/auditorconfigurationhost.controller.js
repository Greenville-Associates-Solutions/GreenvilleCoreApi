// Audit/controllers/auditorconfigurationhost.controller.js — port of analyticsgen4v5/Audit/auditorconfiguration.controller.cs
// (AuditorConfigurationHostController). A thin CRUD, same pattern as apihostexception. apidashboard.html reads
// these through the parent's GET /guid/{auditorGuid} rather than calling this controller directly, but the
// settings page that edits them needs its own create/update/delete.
const { AuditorConfigurationHost } = require("../models/auditorconfiguration.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await AuditorConfigurationHost.find().sort({ auditorConfigurationId: 1, sortOrder: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const item = await AuditorConfigurationHost.findById(req.params.id);
    if (!item) return res.status(404).end();
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByConfig = async (req, res) => {
  try {
    const rows = await AuditorConfigurationHost.find({ auditorConfigurationId: req.params.auditorConfigurationId }).sort({ sortOrder: 1 });
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const item = await AuditorConfigurationHost.create(req.body);
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const item = await AuditorConfigurationHost.findById(req.params.id);
    if (!item) return res.status(404).end();
    for (const field of ["auditorConfigurationId", "apiHostId", "sortOrder", "colorHex"]) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) item[field] = req.body[field];
    }
    await item.save();
    res.status(202).json({ message: `Updated ID:${item._id}` });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const item = await AuditorConfigurationHost.findById(req.params.id);
    if (!item) return res.status(404).end();
    await item.deleteOne();
    res.status(202).json({ message: `Deleted ID:${req.params.id}` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
