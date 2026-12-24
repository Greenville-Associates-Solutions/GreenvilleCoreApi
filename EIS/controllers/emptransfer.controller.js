// EIS/controllers/emptransfer.controller.js — port of analyticsgen4v5/EISControllers/Emptransfer.controller.cs (EmptransferController).
const Emptransfer = require("../models/emptransfer.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Emptransfer.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Emptransfer.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Emptransfer.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await Emptransfer.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "empid")) row.empid = input.empid;
    if (Object.prototype.hasOwnProperty.call(input, "siteidstart")) row.siteidstart = input.siteidstart;
    if (Object.prototype.hasOwnProperty.call(input, "siteidend")) row.siteidend = input.siteidend;
    if (Object.prototype.hasOwnProperty.call(input, "approverid")) row.approverid = input.approverid;
    if (Object.prototype.hasOwnProperty.call(input, "daterequested")) row.daterequested = input.daterequested;
    if (Object.prototype.hasOwnProperty.call(input, "dateapproved")) row.dateapproved = input.dateapproved;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Emptransfer.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
