// EIS/controllers/certcompliance.controller.js — port of analyticsgen4v5/EISControllers/Certcompliance.controller.cs (CertcomplianceController).
const Certcompliance = require("../models/certcompliance.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Certcompliance.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Certcompliance.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Certcompliance.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await Certcompliance.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "certificateid")) row.certificateid = input.certificateid;
    if (Object.prototype.hasOwnProperty.call(input, "certificatename")) row.certificatename = input.certificatename;
    if (Object.prototype.hasOwnProperty.call(input, "bu")) row.bu = input.bu;
    if (Object.prototype.hasOwnProperty.call(input, "branchid")) row.branchid = input.branchid;
    if (Object.prototype.hasOwnProperty.call(input, "managerid")) row.managerid = input.managerid;
    if (Object.prototype.hasOwnProperty.call(input, "regionid")) row.regionid = input.regionid;
    if (Object.prototype.hasOwnProperty.call(input, "companyid")) row.companyid = input.companyid;
    if (Object.prototype.hasOwnProperty.call(input, "compliancedate")) row.compliancedate = input.compliancedate;
    if (Object.prototype.hasOwnProperty.call(input, "warningdate")) row.warningdate = input.warningdate;
    if (Object.prototype.hasOwnProperty.call(input, "warningacknowledged")) row.warningacknowledged = input.warningacknowledged;
    if (Object.prototype.hasOwnProperty.call(input, "responsiblepartyid")) row.responsiblepartyid = input.responsiblepartyid;
    if (Object.prototype.hasOwnProperty.call(input, "complianceid")) row.complianceid = input.complianceid;
    if (Object.prototype.hasOwnProperty.call(input, "projectid")) row.projectid = input.projectid;
    if (Object.prototype.hasOwnProperty.call(input, "customerid")) row.customerid = input.customerid;
    if (Object.prototype.hasOwnProperty.call(input, "vendorid")) row.vendorid = input.vendorid;
    if (Object.prototype.hasOwnProperty.call(input, "compsource")) row.compsource = input.compsource;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Certcompliance.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
