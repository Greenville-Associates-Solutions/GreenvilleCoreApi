// Gem/models/gvendor.model.js — port of analyticsgen4v5/GemModels/Gvendor.cs (GEMAPI.Models.Gvendor).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gvendorSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    vendorid: { type: String, trim: true, default: null },
    vendorname: { type: String, trim: true, default: null },
    vendoraddress1: { type: String, trim: true, default: null },
    vendoraddress2: { type: String, trim: true, default: null },
    vendorcity: { type: String, trim: true, default: null },
    vendorstate: { type: String, trim: true, default: null },
    vendorzip: { type: String, trim: true, default: null }
  },
  { collection: "Gvendors" }
);
gvendorSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gvendor || mongoose.model("Gvendor", gvendorSchema);
