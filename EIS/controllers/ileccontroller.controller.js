// EIS/controllers/ileccontroller.controller.js — port of analyticsgen4v5/EISControllers/ILECCONTROLLER.controller.cs (ILECCONTROLLERController).
const ILECCONTROLLER = require("../models/ileccontroller.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await ILECCONTROLLER.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await ILECCONTROLLER.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await ILECCONTROLLER.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await ILECCONTROLLER.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "controllerid")) row.controllerid = input.controllerid;
    if (Object.prototype.hasOwnProperty.call(input, "ilecname")) row.ilecname = input.ilecname;
    if (Object.prototype.hasOwnProperty.call(input, "ileccontrollergroupid")) row.ileccontrollergroupid = input.ileccontrollergroupid;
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
    const row = await ILECCONTROLLER.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
