// Audit/controllers/tableauditrun.controller.js — port of analyticsgen4v5/Audit/tableauditruncontroller.cs
// (TableAuditRunEndpoints).
const TableAuditRun = require("../models/tableauditrun.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await TableAuditRun.find().sort({ auditDate: -1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const item = await TableAuditRun.findById(req.params.id);
    res.json(item ? [item] : []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByContext = async (req, res) => {
  try {
    const rows = await TableAuditRun.find({ contextName: req.params.contextName }).sort({ auditDate: -1 });
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const item = await TableAuditRun.create(req.body);
    res.status(201).json({ message: `Created ID:${item._id}` });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const item = await TableAuditRun.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).end();
    res.json({});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
