// Gem/models/ggridnode.model.js — port of analyticsgen4v5/GemModels/Ggridnode.cs (GEMAPI.Models.Ggridnode).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const ggridnodeSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    siteid: { type: Number, default: null },
    rackid: { type: Number, default: null },
    locationid: { type: Number, default: null },
    floorid: { type: Number, default: null },
    ipaddress: { type: String, trim: true, default: null },
    telemetryip: { type: String, trim: true, default: null },
    rootid1: { type: Number, default: null },
    rootid2: { type: Number, default: null }
  },
  { collection: "Ggridnodes" }
);
ggridnodeSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Ggridnode || mongoose.model("Ggridnode", ggridnodeSchema);
