// EIS/models/cloudaction.model.js — port of analyticsgen4v5/Models/CLOUDACTION.cs (Enterprise.Models.CLOUDACTION).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const cloudactionSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    cloudname: { type: String, trim: true, default: null },
    cloudcontrollergroupid: { type: Number, default: null },
    actionopstring: { type: String, trim: true, default: null },
    actiontime: { type: Date, default: null },
    exectime: { type: Date, default: null },
    execnode: { type: String, trim: true, default: null },
    companyid: { type: String, trim: true, default: null },
    instanceid: { type: String, trim: true, default: null },
    bu: { type: String, trim: true, default: null }
  },
  { collection: "CLOUDACTIONs" }
);
cloudactionSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.CLOUDACTION || mongoose.model("CLOUDACTION", cloudactionSchema);
