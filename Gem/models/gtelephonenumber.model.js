// Gem/models/gtelephonenumber.model.js — port of analyticsgen4v5/GemModels/Gtelephonenumber.cs (GEMAPI.Models.Gtelephonenumber).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gtelephonenumberSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    tn: { type: String, trim: true, default: null },
    phoneid: { type: Number, default: null },
    channelid: { type: Number, default: null },
    description: { type: String, trim: true, default: null },
    inventoryid: { type: String, trim: true, default: null }
  },
  { collection: "Gtelephonenumbers" }
);
gtelephonenumberSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gtelephonenumber || mongoose.model("Gtelephonenumber", gtelephonenumberSchema);
