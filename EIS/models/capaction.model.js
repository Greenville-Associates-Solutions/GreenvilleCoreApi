// EIS/models/capaction.model.js — port of analyticsgen4v5/Models/CAPACTION.cs (Enterprise.Models.CAPACTION).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const capactionSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    capname: { type: String, trim: true, default: null },
    capcontrollergroupid: { type: Number, default: null },
    actionopstring: { type: String, trim: true, default: null },
    actiontime: { type: Date, default: null },
    exectime: { type: Date, default: null },
    execnode: { type: String, trim: true, default: null },
    companyid: { type: String, trim: true, default: null },
    instanceid: { type: String, trim: true, default: null },
    bu: { type: String, trim: true, default: null }
  },
  { collection: "CAPACTIONs" }
);
capactionSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.CAPACTION || mongoose.model("CAPACTION", capactionSchema);
