// Gem/models/gvolume.model.js — port of analyticsgen4v5/GemModels/Gvolume.cs (GEMAPI.Models.Gvolume).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gvolumeSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    volumeid: { type: String, trim: true, default: null },
    volumetype: { type: Number, default: null },
    diskid: { type: Number, default: null },
    description: { type: String, trim: true, default: null },
    inventoryid: { type: String, trim: true, default: null }
  },
  { collection: "Gvolumes" }
);
gvolumeSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gvolume || mongoose.model("Gvolume", gvolumeSchema);
