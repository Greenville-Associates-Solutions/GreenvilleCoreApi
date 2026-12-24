// Audit/models/auditorconfiguration.model.js — port of analyticsgen4v5/Models/AuditorConfiguration.cs
// (Enterprise.Models.AuditorConfiguration + AuditorConfigurationHost). Two related entities, kept in one file
// since the C# source does too. One AuditorConfiguration per deployed auditor (keyed by auditorGuid, not a
// user - shared by everyone who opens that auditor's dashboard), one AuditorConfigurationHost row per included
// item (apiHostId null = the reserved "local auditor / CockyAuditor platform" row).
const mongoose = require("mongoose");

const auditorConfigurationSchema = new mongoose.Schema(
  {
    // Server-generated, never settable from a request body - same reasoning as the C# source's SQL Server
    // NEWID() default (see the controller's create handler).
    auditorGuid: { type: String, default: () => require("crypto").randomUUID(), unique: true },
    description: { type: String, maxlength: 255 },
    active: { type: Boolean, default: true }
  },
  { collection: "AuditorConfiguration" }
);

const auditorConfigurationHostSchema = new mongoose.Schema(
  {
    auditorConfigurationId: { type: mongoose.Schema.Types.ObjectId, ref: "AuditorConfiguration", required: true },
    // Null = the reserved "local auditor / CockyAuditor platform" row, not a real Apihost record.
    apiHostId: { type: mongoose.Schema.Types.ObjectId, ref: "Apihost", default: null },
    sortOrder: { type: Number, default: 0 },
    colorHex: { type: String, maxlength: 20 }
  },
  { collection: "AuditorConfigurationHost" }
);
auditorConfigurationHostSchema.index({ auditorConfigurationId: 1, apiHostId: 1 }, { unique: true });

module.exports = {
  AuditorConfiguration: mongoose.models.AuditorConfiguration || mongoose.model("AuditorConfiguration", auditorConfigurationSchema),
  AuditorConfigurationHost: mongoose.models.AuditorConfigurationHost || mongoose.model("AuditorConfigurationHost", auditorConfigurationHostSchema)
};
