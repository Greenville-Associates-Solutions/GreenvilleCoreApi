// Gem/models/gwholesaler.model.js — port of analyticsgen4v5/GemModels/Gwholesaler.cs (GEMAPI.Models.Gwholesaler).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gwholesalerSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    wholesalename: { type: String, trim: true, default: null },
    companyid: { type: Number, default: null },
    dynamicsid: { type: String, trim: true, default: null },
    oracleid: { type: String, trim: true, default: null },
    alohaid: { type: String, trim: true, default: null }
  },
  { collection: "Gwholesalers" }
);
gwholesalerSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gwholesaler || mongoose.model("Gwholesaler", gwholesalerSchema);
