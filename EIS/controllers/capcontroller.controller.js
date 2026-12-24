// EIS/controllers/capcontroller.controller.js — port of analyticsgen4v5/EISControllers/CAPCONTROLLER.controller.cs (CAPCONTROLLERController).
const CAPCONTROLLER = require("../models/capcontroller.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await CAPCONTROLLER.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await CAPCONTROLLER.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await CAPCONTROLLER.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await CAPCONTROLLER.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "controllerid")) row.controllerid = input.controllerid;
    if (Object.prototype.hasOwnProperty.call(input, "capname")) row.capname = input.capname;
    if (Object.prototype.hasOwnProperty.call(input, "capcontrollergroupid")) row.capcontrollergroupid = input.capcontrollergroupid;
    if (Object.prototype.hasOwnProperty.call(input, "identitystring")) row.identitystring = input.identitystring;
    if (Object.prototype.hasOwnProperty.call(input, "ipaddress1")) row.ipaddress1 = input.ipaddress1;
    if (Object.prototype.hasOwnProperty.call(input, "ipaddress2")) row.ipaddress2 = input.ipaddress2;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await CAPCONTROLLER.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
