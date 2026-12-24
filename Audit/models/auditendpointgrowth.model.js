// Audit/models/auditendpointgrowth.model.js — port of analyticsgen4v5/Audit/auditendpointgrowth.cs (Enterprise.Models.AuditEndpointGrowth).
const mongoose = require("mongoose");

const auditEndpointGrowthSchema = new mongoose.Schema(
  {
    apiName: { type: String, required: true, trim: true },
    snapshotDate: { type: Date, required: true },
    endpointCount: { type: Number, required: true },
    newEndpointsAdded: { type: String },
    applicationVersion: { type: String, trim: true },
    publicId: { type: String, default: () => require("crypto").randomUUID() }
  },
  { collection: "AuditEndpointGrowths" }
);

module.exports = mongoose.models.AuditEndpointGrowth || mongoose.model("AuditEndpointGrowth", auditEndpointGrowthSchema);
