// EIS/controllers/cloudcontroller.controller.js — port of analyticsgen4v5/EISControllers/CLOUDCONTROLLER.controller.cs (CLOUDCONTROLLERController).
const CLOUDCONTROLLER = require("../models/cloudcontroller.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await CLOUDCONTROLLER.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await CLOUDCONTROLLER.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await CLOUDCONTROLLER.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await CLOUDCONTROLLER.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "controllerid")) row.controllerid = input.controllerid;
    if (Object.prototype.hasOwnProperty.call(input, "cloudname")) row.cloudname = input.cloudname;
    if (Object.prototype.hasOwnProperty.call(input, "cloudcontrollergroupid")) row.cloudcontrollergroupid = input.cloudcontrollergroupid;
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
    const row = await CLOUDCONTROLLER.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
