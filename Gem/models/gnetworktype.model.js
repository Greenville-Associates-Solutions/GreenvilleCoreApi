// Gem/models/gnetworktype.model.js — port of analyticsgen4v5/GemModels/Gnetworktype.cs (GEMAPI.Models.Gnetworktype).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gnetworktypeSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    networktypeid: { type: Number, default: null },
    description: { type: String, trim: true, default: null }
  },
  { collection: "Gnetworktypes" }
);
gnetworktypeSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gnetworktype || mongoose.model("Gnetworktype", gnetworktypeSchema);
