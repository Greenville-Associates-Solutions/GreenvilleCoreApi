// EIS/controllers/proclassesdetail.controller.js — port of analyticsgen4v5/EISControllers/Proclassesdetail.controller.cs (ProclassesdetailController).
const Proclassesdetail = require("../models/proclassesdetail.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Proclassesdetail.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Proclassesdetail.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Proclassesdetail.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await Proclassesdetail.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "classid")) row.classid = input.classid;
    if (Object.prototype.hasOwnProperty.call(input, "vendorid")) row.vendorid = input.vendorid;
    if (Object.prototype.hasOwnProperty.call(input, "instructorid")) row.instructorid = input.instructorid;
    if (Object.prototype.hasOwnProperty.call(input, "trainsiteid")) row.trainsiteid = input.trainsiteid;
    if (Object.prototype.hasOwnProperty.call(input, "technicalcontactname")) row.technicalcontactname = input.technicalcontactname;
    if (Object.prototype.hasOwnProperty.call(input, "technicalcontactemail")) row.technicalcontactemail = input.technicalcontactemail;
    if (Object.prototype.hasOwnProperty.call(input, "technicalcontactphone")) row.technicalcontactphone = input.technicalcontactphone;
    if (Object.prototype.hasOwnProperty.call(input, "providername")) row.providername = input.providername;
    if (Object.prototype.hasOwnProperty.call(input, "description")) row.description = input.description;
    if (Object.prototype.hasOwnProperty.call(input, "startdate")) row.startdate = input.startdate;
    if (Object.prototype.hasOwnProperty.call(input, "enddate")) row.enddate = input.enddate;
    if (Object.prototype.hasOwnProperty.call(input, "comments")) row.comments = input.comments;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Proclassesdetail.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
