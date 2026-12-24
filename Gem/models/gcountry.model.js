// Gem/models/gcountry.model.js — port of analyticsgen4v5/GemModels/Gcountry.cs (GEMAPI.Models.Gcountry).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gcountrySchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    countryid: { type: String, trim: true, default: null },
    exchange: { type: String, trim: true, default: null },
    region: { type: String, trim: true, default: null },
    description: { type: String, trim: true, default: null }
  },
  { collection: "Gcountries" }
);
gcountrySchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gcountry || mongoose.model("Gcountry", gcountrySchema);
