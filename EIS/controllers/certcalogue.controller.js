// EIS/controllers/certcalogue.controller.js — port of analyticsgen4v5/EISControllers/Certcalogue.controller.cs (CertcalogueController).
const Certcalogue = require("../models/certcalogue.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Certcalogue.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Certcalogue.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Certcalogue.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await Certcalogue.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "description")) row.description = input.description;
    if (Object.prototype.hasOwnProperty.call(input, "certtype")) row.certtype = input.certtype;
    if (Object.prototype.hasOwnProperty.call(input, "vendor")) row.vendor = input.vendor;
    if (Object.prototype.hasOwnProperty.call(input, "version")) row.version = input.version;
    if (Object.prototype.hasOwnProperty.call(input, "endoflife")) row.endoflife = input.endoflife;
    if (Object.prototype.hasOwnProperty.call(input, "enddate")) row.enddate = input.enddate;
    if (Object.prototype.hasOwnProperty.call(input, "trainingid")) row.trainingid = input.trainingid;
    if (Object.prototype.hasOwnProperty.call(input, "precursortraining1")) row.precursortraining1 = input.precursortraining1;
    if (Object.prototype.hasOwnProperty.call(input, "precursortraining2")) row.precursortraining2 = input.precursortraining2;
    if (Object.prototype.hasOwnProperty.call(input, "sku")) row.sku = input.sku;
    if (Object.prototype.hasOwnProperty.call(input, "certlistcost")) row.certlistcost = input.certlistcost;
    if (Object.prototype.hasOwnProperty.call(input, "certlistdiscountstd")) row.certlistdiscountstd = input.certlistdiscountstd;
    if (Object.prototype.hasOwnProperty.call(input, "certlistdiscountvprate")) row.certlistdiscountvprate = input.certlistdiscountvprate;
    if (Object.prototype.hasOwnProperty.call(input, "certlevel")) row.certlevel = input.certlevel;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Certcalogue.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
