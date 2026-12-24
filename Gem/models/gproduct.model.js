// Gem/models/gproduct.model.js — port of analyticsgen4v5/GemModels/Gproduct.cs (GEMAPI.Models.Gproduct).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gproductSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    productid: { type: Number, default: null },
    productname: { type: String, trim: true, default: null },
    productWooId: { type: String, trim: true, default: null },
    proudctWooInstance: { type: String, trim: true, default: null },
    productWooUrl: { type: String, trim: true, default: null },
    vendorid: { type: String, trim: true, default: null },
    oracleid: { type: String, trim: true, default: null },
    dynamicsid: { type: String, trim: true, default: null },
    division: { type: String, trim: true, default: null }
  },
  { collection: "Gproducts" }
);
gproductSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gproduct || mongoose.model("Gproduct", gproductSchema);
