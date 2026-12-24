// EIS/controllers/ilecaction.controller.js — port of analyticsgen4v5/EISControllers/ILECACTION.controller.cs (ILECACTIONController).
const ILECACTION = require("../models/ilecaction.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await ILECACTION.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await ILECACTION.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await ILECACTION.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await ILECACTION.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "ilecname")) row.ilecname = input.ilecname;
    if (Object.prototype.hasOwnProperty.call(input, "ileccontrollergroupid")) row.ileccontrollergroupid = input.ileccontrollergroupid;
    if (Object.prototype.hasOwnProperty.call(input, "actionopstring")) row.actionopstring = input.actionopstring;
    if (Object.prototype.hasOwnProperty.call(input, "actiontime")) row.actiontime = input.actiontime;
    if (Object.prototype.hasOwnProperty.call(input, "exectime")) row.exectime = input.exectime;
    if (Object.prototype.hasOwnProperty.call(input, "execnode")) row.execnode = input.execnode;
    if (Object.prototype.hasOwnProperty.call(input, "companyid")) row.companyid = input.companyid;
    if (Object.prototype.hasOwnProperty.call(input, "instanceid")) row.instanceid = input.instanceid;
    if (Object.prototype.hasOwnProperty.call(input, "bu")) row.bu = input.bu;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await ILECACTION.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
