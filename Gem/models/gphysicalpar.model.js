// Gem/models/gphysicalpar.model.js — port of analyticsgen4v5/GemModels/Gphysicalpar.cs (GEMAPI.Models.Gphysicalpar).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gphysicalparSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    siteid: { type: Number, default: null },
    description: { type: String, trim: true, default: null },
    inventoryid: { type: String, trim: true, default: null },
    region: { type: String, trim: true, default: null },
    rackid: { type: String, trim: true, default: null },
    instanceid: { type: Number, default: null },
    custid: { type: Number, default: null },
    serialnumber: { type: String, trim: true, default: null }
  },
  { collection: "Gphysicalpars" }
);
gphysicalparSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gphysicalpar || mongoose.model("Gphysicalpar", gphysicalparSchema);
