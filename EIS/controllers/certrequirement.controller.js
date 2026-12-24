// EIS/controllers/certrequirement.controller.js — port of analyticsgen4v5/EISControllers/Certrequirement.controller.cs (CertrequirementController).
const Certrequirement = require("../models/certrequirement.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Certrequirement.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Certrequirement.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Certrequirement.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await Certrequirement.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "certid")) row.certid = input.certid;
    if (Object.prototype.hasOwnProperty.call(input, "learnid1")) row.learnid1 = input.learnid1;
    if (Object.prototype.hasOwnProperty.call(input, "learnid2")) row.learnid2 = input.learnid2;
    if (Object.prototype.hasOwnProperty.call(input, "learnid3")) row.learnid3 = input.learnid3;
    if (Object.prototype.hasOwnProperty.call(input, "learnid4")) row.learnid4 = input.learnid4;
    if (Object.prototype.hasOwnProperty.call(input, "learnid5")) row.learnid5 = input.learnid5;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Certrequirement.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
