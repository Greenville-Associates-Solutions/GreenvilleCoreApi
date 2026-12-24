// Gem/models/gmanager.model.js — port of analyticsgen4v5/GemModels/Gmanager.cs (GEMAPI.Models.Gmanager).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gmanagerSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    managerid: { type: String, trim: true, default: null },
    fullname: { type: String, trim: true, default: null }
  },
  { collection: "Gmanagers" }
);
gmanagerSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gmanager || mongoose.model("Gmanager", gmanagerSchema);
