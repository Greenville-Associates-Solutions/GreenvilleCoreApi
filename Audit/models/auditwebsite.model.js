// Audit/models/auditwebsite.model.js — port of analyticsgen4v5/Audit/auditwebsite.model.cs (Enterprise.Models.Website).
// SoftDeleteDate comes from the global auditDates plugin (server.js); GET / and the soft-delete behavior below
// reference it directly rather than adding a second isDeleted-style flag.
const mongoose = require("mongoose");

const websiteSchema = new mongoose.Schema(
  {
    inventoryType: { type: String, default: "Webpage" },
    webServerId: { type: mongoose.Schema.Types.ObjectId, ref: "WebServer" },
    websiteName: { type: String, required: true, trim: true },
    applicationName: { type: String, trim: true },
    primaryUrl: { type: String, trim: true },
    secondaryUrl: { type: String, trim: true },
    azureUrl: { type: String, trim: true },
    description: { type: String },
    environment: { type: String, trim: true },
    version: { type: String, trim: true },
    owner: { type: String, trim: true },
    supportTeam: { type: String, trim: true },
    applicationPool: { type: String, trim: true },
    physicalPath: { type: String, trim: true },
    deploymentType: { type: String, trim: true },
    active: { type: Boolean, default: true },
    publicFacing: { type: Boolean, default: false },
    requiresAuthentication: { type: Boolean, default: false },
    notes: { type: String },
    publicId: { type: String, default: () => require("crypto").randomUUID() }
  },
  { collection: "Websites" }
);

module.exports = mongoose.models.Website || mongoose.model("Website", websiteSchema);
