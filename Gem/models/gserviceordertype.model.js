// Gem/models/gserviceordertype.model.js — port of analyticsgen4v5/GemModels/Gserviceordertype.cs (GEMAPI.Models.Gserviceordertype).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gserviceordertypeSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    servicetypedescription: { type: String, trim: true, default: null },
    servicetypeid: { type: Number, default: null }
  },
  { collection: "Gserviceordertypes" }
);
gserviceordertypeSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gserviceordertype || mongoose.model("Gserviceordertype", gserviceordertypeSchema);
