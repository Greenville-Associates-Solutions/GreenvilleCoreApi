// Business/controllers/hr.controller.js — port of analyticsgen4v5/BusinessControllers/PayrollController.cs (HRController).
// SECURITY GAP, flagged rather than silently dropped: the C# source runs every response through
// EnterpriseServices.FieldLevelSecurity.Redact(..., "hr", rolesOfToken) before returning it, masking fields
// (SocialSecurityNo, Salary, ...) a caller's session role isn't granted on this FismaHigh-classified group.
// No Node port of FieldLevelSecurity exists, so getAll/getByUsername below return EmployeeHR documents
// UNREDACTED - every caller who can authenticate sees every field. Do not point real payroll data at this
// until a redaction layer is built.
const mongoose = require("mongoose");
const EmployeeHR = require("../models/employeehr.model");
const User = require("../../models/user");

const GROUP_ROUTE = "/api/hr";
const API_NAME = "HRAPI";
const BUILD = "57";
const SECURITY_CONTACT = "John S. Stritzinger (stritzj@email.sc.edu | 843.352.3459)";
const DATA_CLASSIFICATION = "G4Analytics.FismaHigh";
const AUTH_MODEL = "<route>[/{id}]/{apiusername}/{apipassword}/{token} (ValidationRoutines.ValidateRequest)";

exports.diagnostic = async (req, res) => {
  let database;
  try {
    const state = mongoose.connection.readyState;
    database = state === 1 ? "Reachable" : "Unreachable";
    await User.findOne().select("_id").lean();
  } catch (err) {
    database = err.name;
  }

  const healthy = database === "Reachable";
  const body = {
    group: GROUP_ROUTE,
    apiName: API_NAME,
    build: BUILD,
    status: healthy ? "OK" : "Degraded",
    database,
    authModel: AUTH_MODEL,
    securityContact: SECURITY_CONTACT,
    dataClassification: DATA_CLASSIFICATION,
    serverTimeUtc: new Date().toISOString()
  };

  res.status(healthy ? 200 : 503).json(body);
};

exports.getAll = async (req, res) => {
  try {
    res.json(await EmployeeHR.find());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByUsername = async (req, res) => {
  try {
    const employee = await EmployeeHR.findOne({ username: req.params.employeeUsername });
    if (!employee) return res.status(404).json({ success: false, message: "Employee not found." });
    res.json(employee);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTable = async (req, res) => {
  try {
    res.json(await User.find().sort({ lastname: 1, firstname: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTableById = async (req, res) => {
  try {
    const employee = await User.findById(req.params.id);
    if (!employee) return res.status(404).json({ success: false, message: "Employee not found." });
    res.json(employee);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// SQL Server's CURRENT_USER / USER_NAME() / ORIGINAL_LOGIN() have no Mongo equivalent - returning null
// rather than fabricating values.
exports.whoami = (req, res) => {
  res.json({
    currentUser: null,
    userName: null,
    originalLogin: null,
    note: "whoami has no Mongo equivalent of SQL Server's CURRENT_USER/USER_NAME()/ORIGINAL_LOGIN()."
  });
};

exports.create = (req, res) => {
  res.json({ success: true, message: "POST Success" });
};

exports.update = (req, res) => {
  res.json({ success: true, message: "PUT Success", id: req.params.id });
};
