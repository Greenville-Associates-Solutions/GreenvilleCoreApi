// Gem/models/gengineregion.model.js — port of analyticsgen4v5/GemModels/Gengineregion.cs (GEMAPI.Models.Gengineregion).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gengineregionSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    regiondescription: { type: String, trim: true, default: null },
    regionid: { type: Number, default: null }
  },
  { collection: "Gengineregions" }
);
gengineregionSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gengineregion || mongoose.model("Gengineregion", gengineregionSchema);
