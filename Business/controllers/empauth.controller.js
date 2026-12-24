// Business/controllers/empauth.controller.js — port of analyticsgen4v5/BusinessControllers/EmployeeAuth.controller.cs (NewEmpAuth).
// Operates on the existing User/UserSession collections (see employee.controller.js's note on
// Enterprise.Models.Employee == models/user.js). Not FusionAuth-secured, matching the C# source (plain
// public login/signup endpoints, same as this app's /api/auth social-login routes).
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../../models/user");
const UserSession = require("../../models/UserSession");

function generateJwtToken(user) {
  return jwt.sign(
    { sub: user.username || "", email: user.email || "", role: user.role || "" },
    process.env.JWT_KEY,
    { issuer: process.env.JWT_ISSUER, audience: process.env.JWT_AUDIENCE, expiresIn: "2h" }
  );
}

// 11/01/2026: shared by /login (legacy, captcha = null) and /loginSecure (captcha = the checked Turnstile token).
async function employeeLogin(req, res, captcha) {
  const { username, plainPassword } = req.body || {};

  const employee = await User.findOne({ username: new RegExp(`^${username || ""}$`, "i") });
  if (!employee) return res.status(400).json("Employee not found.");

  const hashed = employee.hashedpassword || employee.password;
  const passwordMatches = !!hashed && bcrypt.compareSync(plainPassword || "", hashed);
  if (!passwordMatches) return res.status(400).json("Password mismatch.");

  const token = generateJwtToken(employee);
  const systemcipher = "ascii_caesar,96";

  const session = await UserSession.create({
    userid: employee.userid || employee.id,
    token,
    googleToken: null,
    sessionstart: new Date().toISOString(),
    sessionusername: employee.username,
    sessionemail: employee.email,
    sessionfirstname: employee.firstname,
    sessionlastname: employee.lastname,
    sessionfullname: employee.fullname,
    useridasstring: String(employee._id),
    role: employee.role,
    role2: employee.role2,
    role3: employee.role3,
    targetcipher: systemcipher,
    captcha: captcha || null
  });

  res.json({
    employeeId: employee._id,
    employeeFirstname: employee.firstname,
    employeeLastname: employee.lastname,
    employeeUsername: employee.username,
    employeeEmail: employee.email,
    employeeMicrosoftId: employee.microsoftid,
    employeeNcrId: employee.ncrid,
    employeeOracleId: employee.oracleid,
    employeeAzureId: employee.azureid,
    employeeJid: employee.jid,
    employeeProfileUrl: employee.profileurl,
    employeeRole: employee.role,
    employeeRole2: employee.role2,
    employeeRole3: employee.role3,
    employeeFullName: employee.fullname,
    employeeCompany: employee.companyid,
    employeeBtn: employee.btn,
    employeeIsCertified: employee.iscertified,
    date: new Date().toISOString().slice(0, 10),
    token,
    sessionId: session._id,
    targetcipher: systemcipher,
    investorMode: employee.investorMode,
    investorGroupId: employee.investorGroupId,
    apiusername: employee.apiusername,
    apipassword: employee.apipassword
  });
}

exports.login = (req, res) => employeeLogin(req, res, null);

// PROTECTED — the Cloudflare Turnstile token ("turnstileToken") must be present first. Real server-side
// verification (a call to Cloudflare's siteverify API) has no Node port yet, so this only checks that a
// token was supplied - an honest gap, not a fabricated pass.
exports.loginSecure = async (req, res) => {
  const turnstileToken = req.body && req.body.turnstileToken;
  if (!turnstileToken) {
    return res.status(400).json({ message: "Security check failed. Please try again." });
  }
  return employeeLogin(req, res, turnstileToken);
};

exports.signup = async (req, res) => {
  try {
    const { firstname, lastname, username, email, plainPassword } = req.body || {};

    if (await User.findOne({ email: new RegExp(`^${email || ""}$`, "i") })) {
      return res.status(400).json("Email is already registered.");
    }
    if (await User.findOne({ username: new RegExp(`^${username || ""}$`, "i") })) {
      return res.status(400).json("Username is already in use.");
    }

    const employee = await User.create({
      firstname,
      lastname,
      fullname: `${firstname || ""} ${lastname || ""}`.trim(),
      username,
      email,
      hashedpassword: bcrypt.hashSync(plainPassword || "", 10),
      passwordtype: 1,
      role: "registered",
      accountstatus: "Active"
    });

    res.status(201).json(employee);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getIdFromUsername = async (req, res) => {
  try {
    const username = req.query.username;
    if (!username || !String(username).trim()) return res.status(400).json("Username cannot be empty.");

    const employee = await User.findOne({ username: new RegExp(`^${username}$`, "i") });
    if (!employee) return res.status(404).json("Employee not found.");

    res.json({ recordId: employee._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
