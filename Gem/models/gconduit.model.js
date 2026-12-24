// Gem/models/gconduit.model.js — port of analyticsgen4v5/GemModels/Gconduit.cs (GEMAPI.Models.Gconduit).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gconduitSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    conduitid: { type: String, trim: true, default: null },
    conduittype: { type: Number, default: null },
    rowid: { type: Number, default: null },
    description: { type: String, trim: true, default: null },
    inventoryid: { type: String, trim: true, default: null }
  },
  { collection: "Gconduits" }
);
gconduitSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gconduit || mongoose.model("Gconduit", gconduitSchema);
