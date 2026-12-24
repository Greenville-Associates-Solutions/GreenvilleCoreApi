// Business/models/ctssnmpv5.model.js — port of analyticsgen4v5/BusinessModels/Ctssnmpv5.cs (Enterprise.Models.Ctssnmpv5).
// Variables/Metadata (Ctssnmpv5Variable/Ctssnmpv5Metadata) have no controller of their own in the C# source and
// aren't returned by this one (no eager .Include), so they're left out here too.
const mongoose = require("mongoose");

const ctssnmpv5Schema = new mongoose.Schema(
  {
    trapId: { type: String, trim: true, default: null },
    timestamp: { type: String, trim: true, default: null },
    sourceIp: { type: String, trim: true, default: null },
    communityString: { type: String, trim: true, default: null },
    snmpVersion: { type: String, trim: true, default: null },
    enterpriseOid: { type: String, trim: true, default: null },
    genericTrapType: { type: Number, default: null },
    specificTrapCode: { type: Number, default: null },
    agentAddress: { type: String, trim: true, default: null },

    messageGuid: { type: String, required: true },
    receivedUtc: { type: Date, required: true },
    destinationIp: { type: String, trim: true, default: null },

    trapOid: { type: String, trim: true, default: null },
    sysUpTime: { type: String, trim: true, default: null },

    engineId: { type: String, trim: true, default: null },
    userName: { type: String, trim: true, default: null },
    securityLevel: { type: String, trim: true, default: null },
    authProtocol: { type: String, trim: true, default: null },
    privacyProtocol: { type: String, trim: true, default: null },
    engineBoots: { type: Number, default: null },
    engineTime: { type: Number, default: null },

    contextEngineId: { type: String, trim: true, default: null },
    contextName: { type: String, trim: true, default: null },

    correlationId: { type: String, trim: true, default: null },
    tenantId: { type: String, trim: true, default: null },
    region: { type: String, trim: true, default: null },

    collectorVersion: { type: String, trim: true, default: null },
    collectionMethod: { type: String, trim: true, default: null },

    jsonPayload: { type: String, default: null },
    rawPayload: { type: String, default: null },

    lat: { type: String, trim: true, default: null },
    long: { type: String, trim: true, default: null },
    ctsfulllocation: { type: String, trim: true, default: null },
    vpnid: { type: String, trim: true, default: null },
    user1: { type: String, trim: true, default: null },
    user2: { type: String, trim: true, default: null },
    user3: { type: String, trim: true, default: null },
    user4: { type: String, trim: true, default: null },
    user5: { type: String, trim: true, default: null },
    loopbackSourceIp: { type: String, trim: true, default: null },
    description: { type: String, trim: true, default: null },
    severity: { type: String, trim: true, default: null },
    vpnid1: { type: String, trim: true, default: null },
    vpnid2: { type: String, trim: true, default: null },
    vpnid3: { type: String, trim: true, default: null },
    vpnid4: { type: String, trim: true, default: null },
    vpnid5: { type: String, trim: true, default: null },

    userid: { type: String, trim: true, default: null },
    oracleid: { type: String, trim: true, default: null },
    dynamicsid: { type: String, trim: true, default: null },
    ncrid: { type: String, trim: true, default: null },
    // Build 315: stamped by VCellResolver in the C# source - never client-settable. No Node port of
    // VCellResolver exists yet, so stampVCell() (in the controller) always clears both to null rather
    // than fabricating a match.
    vCellId: { type: String, trim: true, default: null },
    cellId: { type: String, trim: true, default: null },
    vCellMatchMethod: { type: String, trim: true, default: null },
    inventoryid: { type: String, trim: true, default: null },
    queue: { type: String, trim: true, default: null },
    producttypeid: { type: String, trim: true, default: null },
    techassigned: { type: Number, default: null },
    repairticket: { type: Number, default: null }
  },
  { collection: "Ctssnmpv5s" }
);
ctssnmpv5Schema.index({ messageGuid: 1 });

module.exports = mongoose.models.Ctssnmpv5 || mongoose.model("Ctssnmpv5", ctssnmpv5Schema);
