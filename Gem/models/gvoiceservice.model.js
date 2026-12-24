// Gem/models/gvoiceservice.model.js — port of analyticsgen4v5/GemModels/Gvoiceservice.cs (GEMAPI.Models.Gvoiceservice).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gvoiceserviceSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    networkid: { type: Number, default: null },
    voiceserviceid: { type: String, trim: true, default: null },
    description: { type: String, trim: true, default: null },
    inventoryid: { type: String, trim: true, default: null }
  },
  { collection: "Gvoiceservices" }
);
gvoiceserviceSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gvoiceservice || mongoose.model("Gvoiceservice", gvoiceserviceSchema);
