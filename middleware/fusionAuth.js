// middleware/fusionAuth.js
//
// Express port of the C# EnterpriseServices.FusionAuth helper
// (analyticsgen4rev2/ServicesGlobals/FusionAuth.cs), which every analyticsgen4rev2/Audit controller wraps its
// endpoints in. Every real endpoint is reached at its original path + /:apiusername/:apipassword/:token,
// checked by the same rule SystemConsoleRoutes.js already uses (services/ValidationRoutines.validateRequest).
// The original (credential-less) path is kept mounted too, answering FusionIdentity Error 1002 with an example
// of the secured route, instead of a bare 404.
//
// Status + header: confirmed against the real ServicesGlobals/NewSiteValidationForExtendedAPIs.cs (Challenge /
// ChallengeResult) - every insufficient-credentials response in the C# API, hint routes included, is 401 with
// a `WWW-Authenticate: FusionIdentity realm="Luna5"` header ("so there is exactly one 401 / WWW-Authenticate
// shape to audit" - the C# comment notes a real auditor/scanner checks for this standards-correct challenge).
// Both response paths below must set it.
const ValidationRoutines = require("../services/ValidationRoutines");

const CHALLENGE_HEADER = 'FusionIdentity realm="Luna5"';
const CREDENTIALS = "/:apiusername/:apipassword/:token";

// "/" -> "/:apiusername/:apipassword/:token", "/:id" -> "/:id/:apiusername/:apipassword/:token"
function secure(pattern) {
  const trimmed = pattern.endsWith("/") && pattern !== "/" ? pattern.slice(0, -1) : pattern;
  return (trimmed === "/" ? "" : trimmed) + CREDENTIALS;
}

// Route middleware for a secured path: validates {apiusername}/{apipassword}/{token} before the handler runs.
async function fusionAuth(req, res, next) {
  const { apiusername, apipassword, token } = req.params;
  try {
    const refused = await ValidationRoutines.validateRequest(apiusername, apipassword, token);
    if (refused) return res.set("WWW-Authenticate", CHALLENGE_HEADER).status(401).json(refused);
    next();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Mounts a hint handler at `pattern` (the original, credential-less path) that always answers 1002 with an
// example of the real secured route, so a call without credentials gets a standards-correct 401 challenge
// instead of a bare 404.
function credentialHint(router, groupPath, method, pattern) {
  const base = groupPath.endsWith("/") ? groupPath.slice(0, -1) : groupPath;
  const example = (base + secure(pattern)).replace(/:([A-Za-z0-9_]+)/g, "{$1}");
  router[method.toLowerCase()](pattern, (req, res) =>
    res.set("WWW-Authenticate", CHALLENGE_HEADER).status(401).json({
      errorCode: 1002,
      error: "FusionIdentity Error 1002: apiusername, apipassword and token required",
      example
    })
  );
}

module.exports = { fusionAuth, secure, credentialHint, CREDENTIALS, CHALLENGE_HEADER };
