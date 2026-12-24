// Gem/models/gchanneltype.model.js — port of analyticsgen4v5/GemModels/Gchanneltype.cs (GEMAPI.Models.Gchanneltype).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gchanneltypeSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    channeltypeid: { type: Number, default: null },
    description: { type: String, trim: true, default: null }
  },
  { collection: "Gchanneltypes" }
);
gchanneltypeSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gchanneltype || mongoose.model("Gchanneltype", gchanneltypeSchema);
