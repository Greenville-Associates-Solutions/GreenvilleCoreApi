// Gem/models/gsite.model.js — port of analyticsgen4v5/GemModels/Gsite.cs (GEMAPI.Models.Gsite).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gsiteSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    siteid: { type: String, trim: true, default: null },
    sitedescription: { type: String, trim: true, default: null },
    siteclli: { type: String, trim: true, default: null },
    address1: { type: String, trim: true, default: null },
    address2: { type: String, trim: true, default: null },
    stateregion: { type: String, trim: true, default: null },
    postal: { type: String, trim: true, default: null },
    phone: { type: String, trim: true, default: null },
    fax: { type: String, trim: true, default: null },
    sitecontactid: { type: Number, default: null },
    cllicode: { type: String, trim: true, default: null },
    instanceid: { type: String, trim: true, default: null },
    custid: { type: String, trim: true, default: null },
    region: { type: Number, default: null }
  },
  { collection: "Gsites" }
);
gsiteSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gsite || mongoose.model("Gsite", gsiteSchema);
