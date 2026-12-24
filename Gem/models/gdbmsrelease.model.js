// Gem/models/gdbmsrelease.model.js — port of analyticsgen4v5/GemModels/Gdbmsrelease.cs (GEMAPI.Models.Gdbmsrelease).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gdbmsreleaseSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    vendorname: { type: String, trim: true, default: null },
    vendorid: { type: String, trim: true, default: null },
    releasedescription: { type: String, trim: true, default: null },
    releaseversion: { type: String, trim: true, default: null },
    releasesystemrequirements: { type: String, trim: true, default: null }
  },
  { collection: "Gdbmsreleases" }
);
gdbmsreleaseSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gdbmsrelease || mongoose.model("Gdbmsrelease", gdbmsreleaseSchema);
