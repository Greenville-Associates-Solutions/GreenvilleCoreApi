// Gem/models/ghostimage.model.js — port of analyticsgen4v5/GemModels/Ghostimage.cs (GEMAPI.Models.Ghostimage).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const ghostimageSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    imageid: { type: String, trim: true, default: null },
    description: { type: String, trim: true, default: null },
    imageurl: { type: String, trim: true, default: null },
    imagevendor: { type: String, trim: true, default: null },
    vendoraccountid: { type: String, trim: true, default: null },
    operatingsystem: { type: String, trim: true, default: null },
    inventoryid: { type: String, trim: true, default: null }
  },
  { collection: "Ghostimages" }
);
ghostimageSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Ghostimage || mongoose.model("Ghostimage", ghostimageSchema);
