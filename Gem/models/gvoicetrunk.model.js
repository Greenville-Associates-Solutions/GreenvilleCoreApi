// Gem/models/gvoicetrunk.model.js — port of analyticsgen4v5/GemModels/Gvoicetrunk.cs (GEMAPI.Models.Gvoicetrunk).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gvoicetrunkSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    trunkid: { type: String, trim: true, default: null },
    trunktypeid: { type: Number, default: null },
    description: { type: String, trim: true, default: null },
    inventoryid: { type: String, trim: true, default: null }
  },
  { collection: "Gvoicetrunks" }
);
gvoicetrunkSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gvoicetrunk || mongoose.model("Gvoicetrunk", gvoicetrunkSchema);
