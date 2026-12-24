// Audit/models/tableauditrun.model.js — port of analyticsgen4v5/Audit/tableauditrun.model.cs (Enterprise.Models.TableAuditRun).
const mongoose = require("mongoose");

const tableAuditRunSchema = new mongoose.Schema(
  {
    auditDate: { type: Date, default: Date.now },
    contextName: { type: String, required: true, trim: true },
    success: { type: Boolean, default: false },
    tablesFound: { type: Number, default: 0 },
    tablesInserted: { type: Number, default: 0 },
    tablesUpdated: { type: Number, default: 0 },
    entitiesFound: { type: Number, default: 0 },
    auditFileName: { type: String, trim: true },
    recordedDate: { type: Date, default: Date.now }
  },
  { collection: "TableAuditRun" }
);

module.exports = mongoose.models.TableAuditRun || mongoose.model("TableAuditRun", tableAuditRunSchema);
