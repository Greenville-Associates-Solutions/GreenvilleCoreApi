// Gem/models/gdisk.model.js — port of analyticsgen4v5/GemModels/Gdisk.cs (GEMAPI.Models.Gdisk).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gdiskSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    diskid: { type: String, trim: true, default: null },
    disktype: { type: Number, default: null },
    machineid: { type: Number, default: null },
    siteid: { type: Number, default: null },
    serverid: { type: Number, default: null },
    description: { type: String, trim: true, default: null },
    ipaddress: { type: String, trim: true, default: null },
    telemetryipaddress: { type: String, trim: true, default: null },
    vpnid1: { type: String, trim: true, default: null },
    vpnid2: { type: String, trim: true, default: null },
    lat: { type: String, trim: true, default: null },
    long: { type: String, trim: true, default: null },
    inventoryid: { type: String, trim: true, default: null }
  },
  { collection: "Gdisks" }
);
gdiskSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gdisk || mongoose.model("Gdisk", gdiskSchema);
