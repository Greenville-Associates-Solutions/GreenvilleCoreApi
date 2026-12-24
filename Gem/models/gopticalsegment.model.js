// Gem/models/gopticalsegment.model.js — port of analyticsgen4v5/GemModels/Gopticalsegment.cs (GEMAPI.Models.Gopticalsegment).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gopticalsegmentSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    segmenttypeid: { type: Number, default: null },
    description: { type: String, trim: true, default: null },
    aloc: { type: String, trim: true, default: null },
    zloc: { type: String, trim: true, default: null },
    inventoryid: { type: String, trim: true, default: null }
  },
  { collection: "Gopticalsegments" }
);
gopticalsegmentSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gopticalsegment || mongoose.model("Gopticalsegment", gopticalsegmentSchema);
