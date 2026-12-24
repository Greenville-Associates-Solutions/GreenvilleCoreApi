// services/ApiLogger.js — port of EnterpriseServices.ApiLogger.LogApiWithToken, called by every GemControllers
// (Gem/) endpoint on success. Writes to the existing models/ApiLog.js collection rather than a new one.
// Fire-and-forget: a logging failure must never fail the request it's logging.
const ApiLog = require("../models/ApiLog");

let counter = 0;
function nextId() {
  counter = (counter + 1) % 1000;
  return Date.now() * 1000 + counter;
}

function logApiWithToken(token, apiusername, apiname, endpoint, method, hashid, parameterlist, result) {
  ApiLog.create({
    id: nextId(),
    apiname,
    apinumber: endpoint,
    eptype: method,
    hashid: hashid || 1,
    parameterlist: parameterlist || "N/A",
    apiresult: result || "Success",
    description: `${method} ${endpoint}`
  }).catch(() => {});
}

module.exports = { logApiWithToken };
