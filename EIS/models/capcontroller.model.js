// EIS/models/capcontroller.model.js — port of analyticsgen4v5/Models/CAPCONTROLLER.cs (Enterprise.Models.CAPCONTROLLER).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const capcontrollerSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    controllerid: { type: String, trim: true, default: null },
    capname: { type: String, trim: true, default: null },
    capcontrollergroupid: { type: Number, default: null },
    identitystring: { type: String, trim: true, default: null },
    ipaddress1: { type: String, trim: true, default: null },
    ipaddress2: { type: String, trim: true, default: null }
  },
  { collection: "CAPCONTROLLERs" }
);
capcontrollerSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.CAPCONTROLLER || mongoose.model("CAPCONTROLLER", capcontrollerSchema);
