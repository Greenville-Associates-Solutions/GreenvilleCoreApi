// Gem/models/gdisktype.model.js — port of analyticsgen4v5/GemModels/Gdisktype.cs (GEMAPI.Models.Gdisktype).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gdisktypeSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    disktype: { type: Number, default: null },
    description: { type: String, trim: true, default: null },
    vendorid: { type: String, trim: true, default: null }
  },
  { collection: "Gdisktypes" }
);
gdisktypeSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gdisktype || mongoose.model("Gdisktype", gdisktypeSchema);
