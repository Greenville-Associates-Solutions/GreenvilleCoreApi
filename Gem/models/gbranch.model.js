// Gem/models/gbranch.model.js — port of analyticsgen4v5/GemModels/Gbranch.cs (GEMAPI.Models.Gbranch).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gbranchSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    branchid: { type: String, trim: true, default: null },
    brancdescription: { type: String, trim: true, default: null },
    siteid: { type: String, trim: true, default: null }
  },
  { collection: "Gbranches" }
);
gbranchSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gbranch || mongoose.model("Gbranch", gbranchSchema);
