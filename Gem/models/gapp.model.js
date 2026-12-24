// Gem/models/gapp.model.js — port of analyticsgen4v5/GemModels/Gapp.cs (GEMAPI.Models.Gapp).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gappSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    appid: { type: String, trim: true, default: null },
    appdescription: { type: String, trim: true, default: null },
    apptype: { type: Number, default: null },
    appregion: { type: Number, default: null },
    dbmstype: { type: String, trim: true, default: null },
    dbmsvendor: { type: String, trim: true, default: null },
    dbmstopology: { type: String, trim: true, default: null },
    gridid: { type: Number, default: null },
    targetgeometry: { type: String, trim: true, default: null },
    targetgrid: { type: String, trim: true, default: null },
    targetgridid: { type: Number, default: null },
    iscompliant: { type: Number, default: null },
    licenseid: { type: String, trim: true, default: null },
    vendorid: { type: Number, default: null },
    versionnumber: { type: String, trim: true, default: null },
    totalseats: { type: Number, default: null },
    licenseexpiration: { type: Date, default: null },
    licensetype: { type: Number, default: null },
    legalcontactid: { type: Number, default: null },
    whynoncompliant: { type: String, trim: true, default: null }
  },
  { collection: "Gapps" }
);
gappSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gapp || mongoose.model("Gapp", gappSchema);
