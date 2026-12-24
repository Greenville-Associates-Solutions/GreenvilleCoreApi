// Gem/models/gvpn.model.js — port of analyticsgen4v5/GemModels/Gvpn.cs (GEMAPI.Models.Gvpn).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gvpnSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    vpnid: { type: Number, default: null },
    circuitid: { type: String, trim: true, default: null },
    description: { type: String, trim: true, default: null },
    inventoryid: { type: String, trim: true, default: null }
  },
  { collection: "Gvpns" }
);
gvpnSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gvpn || mongoose.model("Gvpn", gvpnSchema);
