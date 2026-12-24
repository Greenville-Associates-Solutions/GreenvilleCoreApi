// Audit/controllers/auditorconfiguration.controller.js — port of analyticsgen4v5/Audit/auditorconfiguration.controller.cs
// (AuditorConfigurationController).
const { AuditorConfiguration, AuditorConfigurationHost } = require("../models/auditorconfiguration.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await AuditorConfiguration.find().sort({ _id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const item = await AuditorConfiguration.findById(req.params.id);
    if (!item) return res.status(404).end();
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// The config plus its hosts in one call - what apidashboard.html actually uses. Answers 200 with hosts: []
// (not 404) when the guid has no AuditorConfiguration row yet, matching the C# source: "no customization
// saved" is the normal, expected state for most deployments.
exports.getByGuid = async (req, res) => {
  try {
    const config = await AuditorConfiguration.findOne({ auditorGuid: req.params.auditorGuid, active: { $ne: false } });
    if (!config) return res.json({ config: null, hosts: [] });

    const hosts = await AuditorConfigurationHost.find({ auditorConfigurationId: config._id }).sort({ sortOrder: 1 });
    res.json({ config, hosts });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    // auditorGuid is server-generated - never set from the request, so two inserts can never collide.
    const item = new AuditorConfiguration({ ...req.body, auditorGuid: undefined });
    await item.save();
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const item = await AuditorConfiguration.findById(req.params.id);
    if (!item) return res.status(404).end();
    // auditorGuid is immutable once inserted, same reasoning as create.
    if (Object.prototype.hasOwnProperty.call(req.body, "description")) item.description = req.body.description;
    if (Object.prototype.hasOwnProperty.call(req.body, "active")) item.active = req.body.active;
    await item.save();
    res.status(202).json({ message: `Updated ID:${item._id}` });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Also clears its host rows, so a deleted config doesn't leave orphans behind.
exports.remove = async (req, res) => {
  try {
    const item = await AuditorConfiguration.findById(req.params.id);
    if (!item) return res.status(404).end();
    await AuditorConfigurationHost.deleteMany({ auditorConfigurationId: item._id });
    await item.deleteOne();
    res.status(202).json({ message: `Deleted ID:${req.params.id}` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
