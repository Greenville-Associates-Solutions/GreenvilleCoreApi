// Business/controllers/employee.controller.js — port of analyticsgen4v5/BusinessControllers/Employees.cs (EmployeeEndpoints).
// Enterprise.Models.Employee is already represented on this side by models/user.js (see its
// "C# Enterprise.Models.User parity" block - cipherSupportId, database/databaseTables/databaseFields,
// groupid1-5, accountstatus, addressId, applicationIds/applicationPermissions etc. are exactly Employee's
// fields), so this operates on the existing User collection rather than a second one.
// CipherSupport has no Node port yet, so ApplyCipher can only honor cipherSupportId: 0 (clear) or omitted
// (leave as-is) - any other id is refused rather than fabricating a resolved cipher description.
const User = require("../../models/user");
const UserSession = require("../../models/UserSession");

function cleanList(items) {
  if (items == null) return null;
  const seen = new Set();
  const out = [];
  for (const raw of items) {
    if (typeof raw !== "string" || !raw.trim()) continue;
    const trimmed = raw.trim();
    const key = trimmed.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(trimmed);
  }
  return out;
}

// null = leave both fields as they are; 0 = clear both; anything else is refused (no CipherSupport lookup here).
function applyCipher(target, cipherSupportId) {
  if (cipherSupportId == null) return null;
  if (cipherSupportId === 0 || cipherSupportId === "0") {
    target.cipherSupportId = null;
    target.targetcipher = null;
    return null;
  }
  return { error: `CipherSupport lookup is not available on this port yet (requested id ${cipherSupportId}).` };
}

const PUT_FIELDS = [
  "firstname", "lastname", "fullname", "username", "email",
  "employeeid", "microsoftid", "ncrid", "oracleid", "azureid", "plainpassword", "passwordtype", "jid", "profileurl",
  "role", "role2", "role3",
  "investorMode", "investorGroupId", "analystId", "customerId", "displayname", "tenantid", "useridstring",
  "iscertified",
  "groupid1", "groupid2", "groupid3", "groupid4", "groupid5",
  "accountstatus", "accountactiondate", "accountactiondescription",
  "title", "title2", "pronoun", "maritalstatus",
  "phone", "cellphone", "sms",
  "university", "university1", "university2",
  "linkedinurl", "instagramurl", "vimeourl", "facebookurl", "googleurl",
  "activepictureurl",
  "buid", "managerid", "regionid", "branchid",
  "defaultinstanceid", "defaultshardid",
  "btn", "userid",
  "applicationIds", "applicationPermissions"
];

exports.getAll = async (req, res) => {
  try {
    res.json(await User.find());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Profile fields already live on the same User document (see models/user.js), so the "join" the C# source
// does against a separate Userprofiles table is just a field-shaped projection here.
exports.getUserJoin = async (req, res) => {
  try {
    const users = await User.find();
    res.json(
      users.map((u) => ({
        userId: u._id,
        username: u.username,
        fullname: u.fullname,
        email: u.email,
        role: u.role,
        profileUrl: u.profileurl,
        address1: u.address1,
        address2: u.address2,
        city: u.city,
        stateRegion: u.stateregion,
        country: u.country,
        phone: u.phone,
        cellphone: u.cellphone,
        maritalStatus: u.maritalstatus,
        university1: u.university1,
        linkedinUrl: u.linkedinurl,
        instagramUrl: u.instagramurl,
        facebookUrl: u.facebookurl,
        googleUrl: u.googleurl,
        title: u.title,
        pronoun: u.pronoun,
        activePictureUrl: u.activepictureurl,
        postalZip: u.postalzip
      }))
    );
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await User.findById(req.params.id);
    res.json(row ? [row] : []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// A field sent as null (or omitted) is left unchanged.
exports.update = async (req, res) => {
  try {
    const existing = await User.findById(req.params.id);
    if (!existing) return res.status(404).json("No record found for ID:" + req.params.id);

    const input = req.body || {};

    for (const field of PUT_FIELDS) {
      if (input[field] != null) existing[field] = input[field];
    }

    if (input.addressId != null) existing.addressId = input.addressId === 0 ? null : input.addressId;

    if (input.database != null) existing.database = cleanList(input.database);
    if (input.databaseTables != null) existing.databaseTables = cleanList(input.databaseTables);
    if (input.databaseFields != null) existing.databaseFields = cleanList(input.databaseFields);

    const cipherResult = applyCipher(existing, input.cipherSupportId);
    if (cipherResult && cipherResult.error) return res.status(400).json(cipherResult.error);

    await existing.save();

    res.status(202).json("Updated ID:" + existing._id);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const input = { ...req.body };

    const requestedCipher = input.cipherSupportId;
    input.cipherSupportId = null;
    input.targetcipher = null;

    const cipherResult = applyCipher(input, requestedCipher);
    if (cipherResult && cipherResult.error) return res.status(400).json(cipherResult.error);

    if (input.addressId === 0) input.addressId = null;

    input.database = cleanList(input.database) ?? [];
    input.databaseTables = cleanList(input.databaseTables) ?? [];
    input.databaseFields = cleanList(input.databaseFields) ?? [];

    const row = await User.create(input);

    res.status(201).json("Created ID:" + row._id);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.logout = async (req, res) => {
  try {
    const sessions = await UserSession.find({ token: req.params.token, sessioncomplete: { $ne: 1 } });
    if (sessions.length === 0) return res.status(404).json("No open session found for this token");

    const sessionEnd = new Date().toLocaleString("en-US", { timeZone: "America/New_York" });

    for (const session of sessions) {
      session.sessionend = sessionEnd;
      session.sessioncomplete = 1;
    }
    await Promise.all(sessions.map((s) => s.save()));

    res.status(202).json("Logged out session ID:" + sessions.map((s) => s._id).join(","));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await User.findByIdAndDelete(req.params.id);
    if (!row) return res.status(404).json("No record found for ID:" + req.params.id);
    res.json("Deleted ID:" + req.params.id);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
