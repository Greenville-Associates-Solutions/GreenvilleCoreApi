// Gem/models/gopticalring.model.js — port of analyticsgen4v5/GemModels/Gopticalring.cs (GEMAPI.Models.Gopticalring).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gopticalringSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    ringid: { type: String, trim: true, default: null },
    ringtype: { type: Number, default: null },
    siteid1: { type: Number, default: null },
    siteid2: { type: Number, default: null },
    siteid3: { type: Number, default: null },
    siteid4: { type: Number, default: null },
    siteid5: { type: Number, default: null },
    vendorid: { type: Number, default: null },
    description: { type: String, trim: true, default: null },
    ipaddress: { type: String, trim: true, default: null },
    telemetryipaddress: { type: String, trim: true, default: null },
    vpnid1: { type: String, trim: true, default: null },
    vpnid2: { type: String, trim: true, default: null },
    lat: { type: String, trim: true, default: null },
    long: { type: String, trim: true, default: null },
    inventoryid: { type: String, trim: true, default: null }
  },
  { collection: "Gopticalrings" }
);
gopticalringSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gopticalring || mongoose.model("Gopticalring", gopticalringSchema);
