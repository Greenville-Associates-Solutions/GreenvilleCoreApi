// Gem/models/ggridtopology.model.js — port of analyticsgen4v5/GemModels/Ggridtopology.cs (GEMAPI.Models.Ggridtopology).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const ggridtopologySchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    topologyid: { type: String, trim: true, default: null },
    topologydescription: { type: String, trim: true, default: null }
  },
  { collection: "Ggridtopologies" }
);
ggridtopologySchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Ggridtopology || mongoose.model("Ggridtopology", ggridtopologySchema);
