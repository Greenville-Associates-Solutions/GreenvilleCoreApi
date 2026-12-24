// Gem/models/ghostvm.model.js — port of analyticsgen4v5/GemModels/Ghostvm.cs (GEMAPI.Models.Ghostvm).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const ghostvmSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    vmid: { type: String, trim: true, default: null },
    description: { type: String, trim: true, default: null },
    ipaddress: { type: String, trim: true, default: null },
    telemetryipaddress: { type: String, trim: true, default: null },
    vpnid1: { type: String, trim: true, default: null },
    vpnid2: { type: String, trim: true, default: null },
    inventoryid: { type: String, trim: true, default: null },
    archelement: { type: String, trim: true, default: null },
    siteid: { type: String, trim: true, default: null },
    region: { type: String, trim: true, default: null },
    instanceid: { type: Number, default: null },
    custid: { type: Number, default: null },
    serialnumber: { type: String, trim: true, default: null }
  },
  { collection: "Ghostvms" }
);
ghostvmSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Ghostvm || mongoose.model("Ghostvm", ghostvmSchema);
