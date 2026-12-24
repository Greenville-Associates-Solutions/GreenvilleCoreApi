// Business/controllers/ctssnmpv5.controller.js — port of analyticsgen4v5/BusinessControllers/Ctssnmpv5.cs (Ctssnmpv5Endpoints).
// ValidateUser's extra CheckApiSec re-check in the C# source is already what this app's fusionAuth middleware
// (services/ValidationRoutines.validateRequest) enforces - an open session for this login + token, or an
// auditor token whose login belongs to an enabled user - so it isn't duplicated here.
const crypto = require("crypto");
const Ctssnmpv5 = require("../models/ctssnmpv5.model");

const UPDATABLE_FIELDS = [
  "trapId", "timestamp", "sourceIp", "communityString", "snmpVersion", "enterpriseOid",
  "genericTrapType", "specificTrapCode", "agentAddress",
  "messageGuid", "receivedUtc", "destinationIp",
  "trapOid", "sysUpTime",
  "engineId", "userName", "securityLevel", "authProtocol", "privacyProtocol", "engineBoots", "engineTime",
  "contextEngineId", "contextName",
  "correlationId", "tenantId", "region",
  "collectorVersion", "collectionMethod",
  "jsonPayload", "rawPayload",
  "lat", "long", "ctsfulllocation",
  "vpnid", "vpnid1", "vpnid2", "vpnid3", "vpnid4", "vpnid5",
  "user1", "user2", "user3", "user4", "user5",
  "loopbackSourceIp", "description", "severity",
  "userid", "oracleid", "dynamicsid", "ncrid",
  "inventoryid", "queue", "producttypeid", "techassigned", "repairticket"
];

// Build 315: no Node port of VCellResolver exists yet, so this always clears both fields to null -
// an honest "nothing matched" rather than a fabricated geo match.
function stampVCell(record) {
  record.vCellId = null;
  record.vCellMatchMethod = null;
}

exports.getAll = async (req, res) => {
  try {
    res.json(await Ctssnmpv5.find());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Ctssnmpv5.findById(req.params.id);
    if (!row) return res.status(404).json(`Ctssnmpv5 ID ${req.params.id} not found.`);
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const body = { ...req.body };
    if (!body.messageGuid) body.messageGuid = crypto.randomUUID();
    if (!body.receivedUtc) body.receivedUtc = new Date();

    const row = new Ctssnmpv5(body);
    stampVCell(row);
    await row.save();

    res.status(201).json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const record = await Ctssnmpv5.findById(req.params.id);
    if (!record) return res.status(404).json(`Ctssnmpv5 ID ${req.params.id} not found.`);

    const body = req.body || {};
    for (const field of UPDATABLE_FIELDS) {
      if (Object.prototype.hasOwnProperty.call(body, field)) record[field] = body[field];
    }

    // vCellId / VCellMatchMethod are never client-settable - re-resolve only when the location moved.
    if (Object.prototype.hasOwnProperty.call(body, "lat") || Object.prototype.hasOwnProperty.call(body, "long")) {
      stampVCell(record);
    }

    await record.save();

    res.json(record);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Build 315: backfills vCellId/VCellMatchMethod on records that predate the feature. Since no Node port of
// VCellResolver exists, every candidate just gets cleared to null - Resolved/ByMethod stay honest (0/{}).
exports.resolveVCells = async (req, res) => {
  try {
    const all = req.query.all === "true" || req.query.all === true;
    const filter = {
      lat: { $ne: null },
      long: { $ne: null },
      ...(all ? {} : { vCellMatchMethod: null })
    };

    const candidates = await Ctssnmpv5.find(filter);
    for (const record of candidates) stampVCell(record);
    await Promise.all(candidates.map((record) => record.save()));

    res.json({ checked: candidates.length, resolved: 0, byMethod: {} });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Ctssnmpv5.findByIdAndDelete(req.params.id);
    if (!row) return res.status(404).json(`Ctssnmpv5 ID ${req.params.id} not found.`);
    res.json(`Deleted Ctssnmpv5 ID ${req.params.id}`);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
