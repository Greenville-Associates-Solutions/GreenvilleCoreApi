// EIS/controllers/empprofile.controller.js — port of analyticsgen4v5/EISControllers/Empprofile.controller.cs (EmpprofileController).
const Empprofile = require("../models/empprofile.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Empprofile.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Empprofile.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Empprofile.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await Empprofile.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "employeeid")) row.employeeid = input.employeeid;
    if (Object.prototype.hasOwnProperty.call(input, "firstName")) row.firstName = input.firstName;
    if (Object.prototype.hasOwnProperty.call(input, "middleName")) row.middleName = input.middleName;
    if (Object.prototype.hasOwnProperty.call(input, "lastName")) row.lastName = input.lastName;
    if (Object.prototype.hasOwnProperty.call(input, "salutation")) row.salutation = input.salutation;
    if (Object.prototype.hasOwnProperty.call(input, "nickname")) row.nickname = input.nickname;
    if (Object.prototype.hasOwnProperty.call(input, "priorLastName")) row.priorLastName = input.priorLastName;
    if (Object.prototype.hasOwnProperty.call(input, "suffix")) row.suffix = input.suffix;
    if (Object.prototype.hasOwnProperty.call(input, "sSN")) row.sSN = input.sSN;
    if (Object.prototype.hasOwnProperty.call(input, "birthDate")) row.birthDate = input.birthDate;
    if (Object.prototype.hasOwnProperty.call(input, "gender")) row.gender = input.gender;
    if (Object.prototype.hasOwnProperty.call(input, "ethnicity")) row.ethnicity = input.ethnicity;
    if (Object.prototype.hasOwnProperty.call(input, "maritalStatus")) row.maritalStatus = input.maritalStatus;
    if (Object.prototype.hasOwnProperty.call(input, "disabilityStatus")) row.disabilityStatus = input.disabilityStatus;
    if (Object.prototype.hasOwnProperty.call(input, "veteranStatus")) row.veteranStatus = input.veteranStatus;
    if (Object.prototype.hasOwnProperty.call(input, "employeeStatus")) row.employeeStatus = input.employeeStatus;
    if (Object.prototype.hasOwnProperty.call(input, "hireDate")) row.hireDate = input.hireDate;
    if (Object.prototype.hasOwnProperty.call(input, "rehireDate")) row.rehireDate = input.rehireDate;
    if (Object.prototype.hasOwnProperty.call(input, "termDate")) row.termDate = input.termDate;
    if (Object.prototype.hasOwnProperty.call(input, "adjustedSeniorityDate")) row.adjustedSeniorityDate = input.adjustedSeniorityDate;
    if (Object.prototype.hasOwnProperty.call(input, "lengthOfService")) row.lengthOfService = input.lengthOfService;
    if (Object.prototype.hasOwnProperty.call(input, "address1")) row.address1 = input.address1;
    if (Object.prototype.hasOwnProperty.call(input, "address2")) row.address2 = input.address2;
    if (Object.prototype.hasOwnProperty.call(input, "city")) row.city = input.city;
    if (Object.prototype.hasOwnProperty.call(input, "state")) row.state = input.state;
    if (Object.prototype.hasOwnProperty.call(input, "zip")) row.zip = input.zip;
    if (Object.prototype.hasOwnProperty.call(input, "county")) row.county = input.county;
    if (Object.prototype.hasOwnProperty.call(input, "country")) row.country = input.country;
    if (Object.prototype.hasOwnProperty.call(input, "homePhone")) row.homePhone = input.homePhone;
    if (Object.prototype.hasOwnProperty.call(input, "workPhone")) row.workPhone = input.workPhone;
    if (Object.prototype.hasOwnProperty.call(input, "workPhoneExt")) row.workPhoneExt = input.workPhoneExt;
    if (Object.prototype.hasOwnProperty.call(input, "cellPhone")) row.cellPhone = input.cellPhone;
    if (Object.prototype.hasOwnProperty.call(input, "workEmail")) row.workEmail = input.workEmail;
    if (Object.prototype.hasOwnProperty.call(input, "personalEmail")) row.personalEmail = input.personalEmail;
    if (Object.prototype.hasOwnProperty.call(input, "employmentType")) row.employmentType = input.employmentType;
    if (Object.prototype.hasOwnProperty.call(input, "bu")) row.bu = input.bu;
    if (Object.prototype.hasOwnProperty.call(input, "instanceid")) row.instanceid = input.instanceid;
    if (Object.prototype.hasOwnProperty.call(input, "payrollcompid")) row.payrollcompid = input.payrollcompid;
    if (Object.prototype.hasOwnProperty.call(input, "payroll_subcompid")) row.payroll_subcompid = input.payroll_subcompid;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Empprofile.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
