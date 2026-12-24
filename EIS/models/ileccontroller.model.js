// EIS/models/ileccontroller.model.js — port of analyticsgen4v5/Models/ILECCONTROLLER.cs (Enterprise.Models.ILECCONTROLLER).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const ileccontrollerSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    controllerid: { type: String, trim: true, default: null },
    ilecname: { type: String, trim: true, default: null },
    ileccontrollergroupid: { type: Number, default: null },
    identitystring: { type: String, trim: true, default: null },
    ipaddress1: { type: String, trim: true, default: null },
    ipaddress2: { type: String, trim: true, default: null }
  },
  { collection: "ILECCONTROLLERs" }
);
ileccontrollerSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.ILECCONTROLLER || mongoose.model("ILECCONTROLLER", ileccontrollerSchema);
