// Gem/models/gcustomer.model.js — port of analyticsgen4v5/GemModels/Gcustomer.cs (GEMAPI.Models.Gcustomer).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gcustomerSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    description: { type: String, trim: true, default: null },
    address1: { type: String, trim: true, default: null },
    address2: { type: String, trim: true, default: null },
    city: { type: String, trim: true, default: null },
    state: { type: String, trim: true, default: null },
    zip: { type: String, trim: true, default: null },
    phone: { type: String, trim: true, default: null },
    inventoryid: { type: String, trim: true, default: null },
    customerid: { type: String, trim: true, default: null },
    oracleid: { type: String, trim: true, default: null },
    dynamicsid: { type: String, trim: true, default: null },
    alohaid: { type: String, trim: true, default: null }
  },
  { collection: "Gcustomers" }
);
gcustomerSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gcustomer || mongoose.model("Gcustomer", gcustomerSchema);
