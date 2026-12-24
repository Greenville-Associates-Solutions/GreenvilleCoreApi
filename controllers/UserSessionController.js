const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const UserSession = require("../models/UserSession");
const User = require("../models/user");

// ===================================================================================
// Port of analyticsgen4v5/SecurityControllers/Z2UsersessionController.cs (UsersessionEndpoints).
// Mounted separately at /api/Usersession (routes/UserSessionSecureRoutes.js) rather than added to the plain
// CRUD above, since the C# source's "no credentials" routes answer a 1002 hint instead of open data - mixing
// that into the same router as the always-open /usersessions endpoints above would make GET / behave
// differently depending on which base path reached it, which Express can't express in one router.
// ===================================================================================

const OBJECT_ID = /^[a-f0-9]{24}$/i;
const GROUP = "/api/Usersession";
const SECURITY_CONTACT = "John S. Stritzinger (stritzj@email.sc.edu | 843.352.3459)";
const DATA_CLASSIFICATION = "G4Analytics.FismaHigh";
const AUTH_MODEL = "<route>/secure/{apiusername}/{apipassword}/{token}; POST /{userId} and PUT /{id}?UserToken= open (session sign-in / sign-out)";

// 401 + WWW-Authenticate: FusionIdentity realm="Luna5" - see middleware/fusionAuth.js's CHALLENGE_HEADER note;
// matches ServicesGlobals/NewSiteValidationForExtendedAPIs.cs's Challenge/ChallengeResult exactly.
function credentialsRequired(res, example) {
  return res.set("WWW-Authenticate", 'FusionIdentity realm="Luna5"').status(401).json({
    errorCode: 1002,
    error: "FusionIdentity Error 1002: apiusername, apipassword and token required",
    example
  });
}

// A session's userid is numeric (legacy) and useridasstring mirrors a User's _id or numeric id as a string -
// same dual-lookup ValidationRoutines.js already uses to resolve a session's owner.
async function findUserByFlexibleId(userId) {
  if (OBJECT_ID.test(userId)) {
    const byObjectId = await User.findById(userId);
    if (byObjectId) return byObjectId;
  }
  const numericId = Number(userId);
  if (!Number.isNaN(numericId)) {
    return User.findOne({ $or: [{ userid: numericId }, { id: numericId }] });
  }
  return null;
}

// Constant-time compare; a blank stored token never matches.
function sameSecret(given, stored) {
  if (!stored) return false;
  const a = Buffer.from(given || "", "utf8");
  const b = Buffer.from(stored, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

// What PUT answers: no token, no twofactorkey.
function summary(s) {
  return { id: s._id, sessioncomplete: s.sessioncomplete, acknowledged: s.acknowledged, sessionend: s.sessionend };
}

const APPLICABLE_FIELDS = [
  "userid", "token", "googleToken", "facebookToken", "microsoftToken", "targetcipher", "actionpriority",
  "sessionstart", "sessionend", "sessionrecorded", "sessionrecordurl", "sessiondescription", "sessionusername",
  "sessionemail", "sessionfirstname", "sessionlastname", "sessionfullname", "twofactorkeysmsdestination",
  "twofactorkeyemaildestination", "twofactorprovider", "twofactorprovidertoken", "twofactorproviderauthstring",
  "useridasstring", "acknowledged", "sessioncomplete", "twofactorkey", "captcha"
];

function applyFields(session, input) {
  if (!input) return;
  for (const field of APPLICABLE_FIELDS) {
    if (input[field] !== undefined && input[field] !== null) session[field] = input[field];
  }
}

function signJwtFor(user) {
  return jwt.sign(
    {
      sub: user.username || "",
      email: user.email || "",
      jti: crypto.randomUUID(),
      role: user.role || ""
    },
    process.env.JWT_KEY,
    { issuer: process.env.JWT_ISSUER, audience: process.env.JWT_AUDIENCE, expiresIn: "2h" }
  );
}

async function signIn(userId, input) {
  const user = await findUserByFlexibleId(userId);
  if (!user) return { status: 400, body: { error: "User not found." } };

  const ownerIdString = String(user._id);
  const numericUserId = user.userid || user.id || 0;

  // Odd but matches the C# source exactly: an existing session for this user (if any) also gets patched with
  // whatever input was supplied (a no-op when input is empty, which it is for a normal sign-in call) - the
  // new session below is still always created regardless.
  const previous = await UserSession.findOne({
    $or: [{ useridasstring: ownerIdString }, { userid: numericUserId }]
  });
  if (previous) {
    applyFields(previous, input);
    previous.customerId = user.customerId || "UnknownCustomerId";
    await previous.save();
  }

  if (!process.env.JWT_KEY) return { status: 500, body: { error: "JWT Key is not configured." } };
  const token = signJwtFor(user);

  const newSession = await UserSession.create({
    userid: numericUserId,
    useridasstring: ownerIdString,
    token,
    sessionstart: new Date().toISOString(),
    sessiondescription: "Session created",
    sessionusername: user.username,
    sessionemail: user.email,
    sessionfirstname: user.firstname,
    sessionlastname: user.lastname,
    sessionfullname: user.fullname,
    customerId: user.customerId || "UnknownCustomerId",
    role: user.role,
    role2: user.role2,
    role3: user.role3,
    sessioncomplete: 0,
    acknowledged: 0
  });

  return {
    status: 201,
    body: { id: newSession._id, userid: newSession.userid, token: newSession.token, sessionstart: newSession.sessionstart }
  };
}

// =====================================================
// DIAGNOSTIC (open; no session data)
// =====================================================
exports.diagnostic = async (req, res) => {
  let database = "Error";
  let schema = "Error";
  try {
    database = mongoose.connection.readyState === 1 ? "Reachable" : "Unreachable";
    await UserSession.findOne().select("_id customerId").lean();
    schema = "OK";
  } catch (err) {
    database = "Error";
    schema = err.name || "Error";
  }

  const ok = database === "Reachable" && schema === "OK";
  const body = {
    group: GROUP,
    apiName: "UsersessionAPI",
    apiNumber: "001",
    build: "57",
    status: ok ? "OK" : "Degraded",
    database,
    schema,
    authModel: AUTH_MODEL,
    securityContact: SECURITY_CONTACT,
    dataClassification: DATA_CLASSIFICATION,
    serverTimeUtc: new Date().toISOString()
  };
  res.status(ok ? 200 : 503).json(body);
};

// =====================================================
// GET ALL / GET BY ID / GET BY USER ID - no-credential stubs answer the 1002 hint; secure forms do the work.
// =====================================================
exports.getAllNoToken = (req, res) => credentialsRequired(res, `${GROUP}/secure/{apiusername}/{apipassword}/{token}`);
exports.getAllSecure = async (req, res) => {
  try {
    res.json(await UserSession.find());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByIdNoToken = (req, res) => credentialsRequired(res, `${GROUP}/${req.params.id}/secure/{apiusername}/{apipassword}/{token}`);
exports.getByIdSecure = async (req, res) => {
  try {
    const session = await UserSession.findById(req.params.id);
    res.json(session ? [session] : []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByUserIdNoToken = (req, res) => credentialsRequired(res, `${GROUP}/user/${req.params.userId}/secure/{apiusername}/{apipassword}/{token}`);
exports.getByUserIdSecure = async (req, res) => {
  try {
    res.json(await UserSession.find({ useridasstring: req.params.userId }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// =====================================================
// APISEC-CHECK - compares supplied creds/token against stored Usersessions rows, without echoing stored
// values back. Called with the fallback login on the secure segment; checkUsername/checkPassword/checkToken
// are the VALUES being checked, not the call's own credentials.
// =====================================================
exports.apisecCheckNoToken = (req, res) => {
  const { userId, checkUsername, checkPassword, checkToken } = req.params;
  return credentialsRequired(
    res,
    `${GROUP}/apisec-check/${userId}/${checkUsername}/${checkPassword}/${checkToken}/secure/{apiusername}/{apipassword}/{token}`
  );
};
exports.apisecCheckSecure = async (req, res) => {
  try {
    const { userId, checkUsername, checkPassword, checkToken } = req.params;
    const numericUserId = Number(userId);
    const rows = !Number.isNaN(numericUserId)
      ? await UserSession.find({ $or: [{ userid: numericUserId }, { useridasstring: userId }] })
      : await UserSession.find({ useridasstring: userId });

    const tokenRow = rows.find((x) => x.token === checkToken);
    const reasons = [];
    let matchUsername, matchPassword;

    // api242's UserSession has no apiusername/apipassword copy (see services/ValidationRoutines.js) - the
    // closest equivalent is checking the owning User's own apiusername/apipassword instead.
    if (tokenRow) {
      const owner = await findUserByFlexibleId(String(tokenRow.userid) || userId);
      matchUsername = !!owner && owner.apiusername === checkUsername;
      matchPassword = !!owner && owner.apipassword === checkPassword;
    } else {
      const owner = await findUserByFlexibleId(userId);
      matchUsername = !!owner && owner.apiusername === checkUsername;
      matchPassword = !!owner && owner.apipassword === checkPassword;
      reasons.push("no Usersessions row for this user has this token");
    }
    const matchToken = !!tokenRow;

    const openSessions = rows.filter((x) => x.sessioncomplete !== 1);
    const latestOpen = openSessions.sort((a, b) => String(b._id).localeCompare(String(a._id)))[0];
    const tokenIsLatestOpen = !!tokenRow && !!latestOpen && String(tokenRow._id) === String(latestOpen._id);

    res.json({
      verdict: matchUsername && matchPassword && matchToken ? "match" : "mismatch",
      matches: { apiusername: matchUsername, apipassword: matchPassword, token: matchToken },
      tokenRow: tokenRow ? { sessionId: tokenRow._id } : null,
      latestOpenSessionId: latestOpen ? latestOpen._id : null,
      tokenIsLatestOpen,
      reasons
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// =====================================================
// PUT WITH THE SESSION'S OWN TOKEN (description / sign-out). Only ?UserToken=<this session's token>, and only
// sessiondescription, sessioncomplete, sessionend. Same answer for "no such session" and "not this session's
// token", so ids can't be probed.
// =====================================================
exports.putOwnToken = async (req, res) => {
  const example = `${GROUP}/${req.params.id}/secure/{apiusername}/{apipassword}/{token}`;
  const userToken = req.query.UserToken;
  const input = req.body;
  if (!userToken || !userToken.trim() || !input) return credentialsRequired(res, example);

  try {
    const session = await UserSession.findById(req.params.id);
    if (!session || !sameSecret(userToken, session.token)) return credentialsRequired(res, example);

    if (input.sessiondescription !== undefined && input.sessiondescription !== null) session.sessiondescription = input.sessiondescription;
    if (input.sessioncomplete !== undefined && input.sessioncomplete !== null) session.sessioncomplete = input.sessioncomplete;
    if (input.sessionend !== undefined && input.sessionend !== null) session.sessionend = input.sessionend;

    await session.save();
    res.status(202).json(summary(session));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// =====================================================
// PUT SECURE - full field update.
// =====================================================
exports.putSecure = async (req, res) => {
  try {
    const session = await UserSession.findById(req.params.id);
    if (!session) return res.status(404).end();

    const owner = await findUserByFlexibleId(String(session.userid));
    applyFields(session, req.body);
    if (owner) session.customerId = owner.customerId || "UnknownCustomerId";

    await session.save();
    res.status(202).json(summary(session));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// =====================================================
// POST OPEN - creates the session and its token. No token can be required here: this is where the token
// comes from. OPEN_SESSION_USER_IDS (comma-separated, env) limits this to those user ids; unset = any user.
// =====================================================
exports.signInOpen = async (req, res) => {
  const { userId } = req.params;
  const allowed = process.env.OPEN_SESSION_USER_IDS;
  if (allowed && allowed.trim()) {
    const allowedIds = allowed.split(",").map((s) => s.trim()).filter(Boolean);
    if (!allowedIds.includes(String(userId))) {
      return credentialsRequired(res, `${GROUP}/${userId}/secure/{apiusername}/{apipassword}/{token}`);
    }
  }

  const result = await signIn(userId, req.body);
  res.status(result.status).json(result.body);
};

// =====================================================
// POST SECURE
// =====================================================
exports.signInSecure = async (req, res) => {
  const result = await signIn(req.params.userId, req.body);
  res.status(result.status).json(result.body);
};

// =====================================================
// DELETE - no-credential stub answers the 1002 hint; secure form does the real delete.
// =====================================================
exports.deleteNoToken = (req, res) => credentialsRequired(res, `${GROUP}/${req.params.id}/secure/{apiusername}/{apipassword}/{token}`);
exports.deleteSecure = async (req, res) => {
  try {
    const session = await UserSession.findByIdAndDelete(req.params.id);
    if (!session) return res.status(404).end();
    res.status(204).end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET all sessions
exports.getAllSessions = async (req, res) => {
  try {
    const sessions = await UserSession.find();
    res.json(sessions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET session by ID
exports.getSessionById = async (req, res) => {
  try {
    const session = await UserSession.findById(req.params.id);
    if (!session) return res.status(404).json({ message: "Session not found" });
    res.json(session);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE session
exports.createSession = async (req, res) => {
  try {
    const session = new UserSession(req.body);
    await session.save();
    res.status(201).json(session);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// UPDATE session
exports.updateSession = async (req, res) => {
  try {
    const session = await UserSession.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!session) return res.status(404).json({ message: "Session not found" });
    res.json(session);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE session
exports.deleteSession = async (req, res) => {
  try {
    const session = await UserSession.findByIdAndDelete(req.params.id);
    if (!session) return res.status(404).json({ message: "Session not found" });
    res.json({ message: "Session deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
