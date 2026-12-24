// EIS/controllers/voicecommand.controller.js — port of analyticsgen4v5/EISControllers/Voicecommand.controller.cs (VoicecommandController).
const Voicecommand = require("../models/voicecommand.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Voicecommand.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Voicecommand.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Voicecommand.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await Voicecommand.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "commandtype")) row.commandtype = input.commandtype;
    if (Object.prototype.hasOwnProperty.call(input, "voicebloburl")) row.voicebloburl = input.voicebloburl;
    if (Object.prototype.hasOwnProperty.call(input, "actiontime")) row.actiontime = input.actiontime;
    if (Object.prototype.hasOwnProperty.call(input, "actiontype")) row.actiontype = input.actiontype;
    if (Object.prototype.hasOwnProperty.call(input, "status")) row.status = input.status;
    if (Object.prototype.hasOwnProperty.call(input, "useridstring")) row.useridstring = input.useridstring;
    if (Object.prototype.hasOwnProperty.call(input, "userid")) row.userid = input.userid;
    if (Object.prototype.hasOwnProperty.call(input, "displayname")) row.displayname = input.displayname;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Voicecommand.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
