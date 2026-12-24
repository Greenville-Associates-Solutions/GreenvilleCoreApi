// Gem/models/ghostlpar.model.js — port of analyticsgen4v5/GemModels/Ghostlpar.cs (GEMAPI.Models.Ghostlpar).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const ghostlparSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    lparid: { type: String, trim: true, default: null },
    description: { type: String, trim: true, default: null },
    ipaddress: { type: String, trim: true, default: null },
    telemetryipaddress: { type: String, trim: true, default: null },
    vpnid1: { type: String, trim: true, default: null },
    vpnid2: { type: String, trim: true, default: null },
    inventoryid: { type: String, trim: true, default: null },
    region: { type: String, trim: true, default: null },
    siteid: { type: String, trim: true, default: null },
    instanceid: { type: Number, default: null },
    custid: { type: Number, default: null },
    serialnumber: { type: String, trim: true, default: null }
  },
  { collection: "Ghostlpars" }
);
ghostlparSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Ghostlpar || mongoose.model("Ghostlpar", ghostlparSchema);
