// Gem/models/gbregion.model.js — port of analyticsgen4v5/GemModels/Gbregion.cs (GEMAPI.Models.Gbregion).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gbregionSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    regionid: { type: String, trim: true, default: null },
    regiondescription: { type: String, trim: true, default: null }
  },
  { collection: "Gbregions" }
);
gbregionSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gbregion || mongoose.model("Gbregion", gbregionSchema);
