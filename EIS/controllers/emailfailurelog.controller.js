// EIS/controllers/emailfailurelog.controller.js — port of analyticsgen4v5/EISControllers/Emailfailurelog.controller.cs (EmailfailurelogController).
const Emailfailurelog = require("../../Security/models/emailfailurelog.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Emailfailurelog.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Emailfailurelog.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Emailfailurelog.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await Emailfailurelog.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "userid")) row.userid = input.userid;
    if (Object.prototype.hasOwnProperty.call(input, "useremail")) row.useremail = input.useremail;
    if (Object.prototype.hasOwnProperty.call(input, "subject")) row.subject = input.subject;
    if (Object.prototype.hasOwnProperty.call(input, "errorMessage")) row.errorMessage = input.errorMessage;
    if (Object.prototype.hasOwnProperty.call(input, "failedAt")) row.failedAt = input.failedAt;
    if (Object.prototype.hasOwnProperty.call(input, "retryCount")) row.retryCount = input.retryCount;
    if (Object.prototype.hasOwnProperty.call(input, "resolved")) row.resolved = input.resolved;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Emailfailurelog.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
