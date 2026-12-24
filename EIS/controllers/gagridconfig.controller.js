// EIS/controllers/gagridconfig.controller.js — port of analyticsgen4v5/EISControllers/Gagridconfig.controller.cs (GagridconfigController).
const Gagridconfig = require("../models/gagridconfig.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Gagridconfig.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Gagridconfig.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Gagridconfig.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await Gagridconfig.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "regionid")) row.regionid = input.regionid;
    if (Object.prototype.hasOwnProperty.call(input, "gridinstance")) row.gridinstance = input.gridinstance;
    if (Object.prototype.hasOwnProperty.call(input, "nodeid")) row.nodeid = input.nodeid;
    if (Object.prototype.hasOwnProperty.call(input, "nodename")) row.nodename = input.nodename;
    if (Object.prototype.hasOwnProperty.call(input, "sqllocaltype")) row.sqllocaltype = input.sqllocaltype;
    if (Object.prototype.hasOwnProperty.call(input, "nodedbms1")) row.nodedbms1 = input.nodedbms1;
    if (Object.prototype.hasOwnProperty.call(input, "nodedbm1sid")) row.nodedbm1sid = input.nodedbm1sid;
    if (Object.prototype.hasOwnProperty.call(input, "node1ip")) row.node1ip = input.node1ip;
    if (Object.prototype.hasOwnProperty.call(input, "node1port")) row.node1port = input.node1port;
    if (Object.prototype.hasOwnProperty.call(input, "nodedbms2")) row.nodedbms2 = input.nodedbms2;
    if (Object.prototype.hasOwnProperty.call(input, "nodedbm2sid")) row.nodedbm2sid = input.nodedbm2sid;
    if (Object.prototype.hasOwnProperty.call(input, "node2ip")) row.node2ip = input.node2ip;
    if (Object.prototype.hasOwnProperty.call(input, "node2port")) row.node2port = input.node2port;
    if (Object.prototype.hasOwnProperty.call(input, "nodedbms3")) row.nodedbms3 = input.nodedbms3;
    if (Object.prototype.hasOwnProperty.call(input, "nodedbm3sid")) row.nodedbm3sid = input.nodedbm3sid;
    if (Object.prototype.hasOwnProperty.call(input, "node3ip")) row.node3ip = input.node3ip;
    if (Object.prototype.hasOwnProperty.call(input, "node3port")) row.node3port = input.node3port;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Gagridconfig.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
