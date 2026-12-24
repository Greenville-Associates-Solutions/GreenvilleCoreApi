// EIS/models/cloudcontroller.model.js — port of analyticsgen4v5/Models/CLOUDCONTROLLER.cs (Enterprise.Models.CLOUDCONTROLLER).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const cloudcontrollerSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    controllerid: { type: String, trim: true, default: null },
    cloudname: { type: String, trim: true, default: null },
    cloudcontrollergroupid: { type: Number, default: null },
    identitystring: { type: String, trim: true, default: null },
    ipaddress1: { type: String, trim: true, default: null },
    ipaddress2: { type: String, trim: true, default: null }
  },
  { collection: "CLOUDCONTROLLERs" }
);
cloudcontrollerSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.CLOUDCONTROLLER || mongoose.model("CLOUDCONTROLLER", cloudcontrollerSchema);
