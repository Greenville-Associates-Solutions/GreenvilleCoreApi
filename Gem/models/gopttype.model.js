// Gem/models/gopttype.model.js — port of analyticsgen4v5/GemModels/Gopttype.cs (GEMAPI.Models.Gopttype).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gopttypeSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    opttypeid: { type: Number, default: null },
    description: { type: String, trim: true, default: null }
  },
  { collection: "Gopttypes" }
);
gopttypeSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gopttype || mongoose.model("Gopttype", gopttypeSchema);
