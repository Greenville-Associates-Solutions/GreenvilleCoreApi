// EIS/models/ilecaction.model.js — port of analyticsgen4v5/Models/ILECACTION.cs (Enterprise.Models.ILECACTION).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const ilecactionSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    ilecname: { type: String, trim: true, default: null },
    ileccontrollergroupid: { type: Number, default: null },
    actionopstring: { type: String, trim: true, default: null },
    actiontime: { type: Date, default: null },
    exectime: { type: Date, default: null },
    execnode: { type: String, trim: true, default: null },
    companyid: { type: String, trim: true, default: null },
    instanceid: { type: String, trim: true, default: null },
    bu: { type: String, trim: true, default: null }
  },
  { collection: "ILECACTIONs" }
);
ilecactionSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.ILECACTION || mongoose.model("ILECACTION", ilecactionSchema);
