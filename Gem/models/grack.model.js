// Gem/models/grack.model.js — port of analyticsgen4v5/GemModels/Grack.cs (GEMAPI.Models.Grack).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const grackSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    siteid: { type: String, trim: true, default: null },
    region: { type: String, trim: true, default: null },
    floor: { type: String, trim: true, default: null },
    description: { type: String, trim: true, default: null },
    suite: { type: String, trim: true, default: null },
    instanceid: { type: String, trim: true, default: null },
    custid: { type: String, trim: true, default: null }
  },
  { collection: "Gracks" }
);
grackSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Grack || mongoose.model("Grack", grackSchema);
