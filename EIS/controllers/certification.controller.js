// EIS/controllers/certification.controller.js — port of analyticsgen4v5/EISControllers/Certification.controller.cs (CertificationController).
const Certification = require("../models/certification.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Certification.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Certification.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Certification.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await Certification.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "employee")) row.employee = input.employee;
    if (Object.prototype.hasOwnProperty.call(input, "employeeid")) row.employeeid = input.employeeid;
    if (Object.prototype.hasOwnProperty.call(input, "certname")) row.certname = input.certname;
    if (Object.prototype.hasOwnProperty.call(input, "revision")) row.revision = input.revision;
    if (Object.prototype.hasOwnProperty.call(input, "certdate")) row.certdate = input.certdate;
    if (Object.prototype.hasOwnProperty.call(input, "revisedate")) row.revisedate = input.revisedate;
    if (Object.prototype.hasOwnProperty.call(input, "bu")) row.bu = input.bu;
    if (Object.prototype.hasOwnProperty.call(input, "comments")) row.comments = input.comments;
    if (Object.prototype.hasOwnProperty.call(input, "certificationbloburl")) row.certificationbloburl = input.certificationbloburl;
    if (Object.prototype.hasOwnProperty.call(input, "certlevel")) row.certlevel = input.certlevel;
    if (Object.prototype.hasOwnProperty.call(input, "userid")) row.userid = input.userid;
    if (Object.prototype.hasOwnProperty.call(input, "fullname")) row.fullname = input.fullname;
    if (Object.prototype.hasOwnProperty.call(input, "certype")) row.certype = input.certype;
    if (Object.prototype.hasOwnProperty.call(input, "employeeidasinteger")) row.employeeidasinteger = input.employeeidasinteger;
    if (Object.prototype.hasOwnProperty.call(input, "companyid")) row.companyid = input.companyid;
    if (Object.prototype.hasOwnProperty.call(input, "employeeEmail")) row.employeeEmail = input.employeeEmail;
    if (Object.prototype.hasOwnProperty.call(input, "regionid")) row.regionid = input.regionid;
    if (Object.prototype.hasOwnProperty.call(input, "managerid")) row.managerid = input.managerid;
    if (Object.prototype.hasOwnProperty.call(input, "branchid")) row.branchid = input.branchid;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Certification.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
