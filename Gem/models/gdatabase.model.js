// Gem/models/gdatabase.model.js — port of analyticsgen4v5/GemModels/Gdatabase.cs (GEMAPI.Models.Gdatabase).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gdatabaseSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    siteid: { type: Number, default: null },
    parentid: { type: Number, default: null },
    description: { type: String, trim: true, default: null },
    bu: { type: Number, default: null },
    branchid: { type: Number, default: null },
    ownerid: { type: String, trim: true, default: null },
    vendorid: { type: String, trim: true, default: null },
    techcontactid: { type: Number, default: null },
    sitecontactid: { type: Number, default: null },
    region: { type: Number, default: null },
    instanceid: { type: Number, default: null }
  },
  { collection: "Gdatabases" }
);
gdatabaseSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gdatabase || mongoose.model("Gdatabase", gdatabaseSchema);
