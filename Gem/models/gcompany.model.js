// Gem/models/gcompany.model.js — port of analyticsgen4v5/GemModels/Gcompany.cs (GEMAPI.Models.Gcompany).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gcompanySchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    companyname: { type: String, trim: true, default: null },
    dynamicsid: { type: String, trim: true, default: null },
    oracleid: { type: String, trim: true, default: null },
    alohaid: { type: String, trim: true, default: null },
    region: { type: Number, default: null },
    sitehq: { type: Number, default: null }
  },
  { collection: "Gcompanies" }
);
gcompanySchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gcompany || mongoose.model("Gcompany", gcompanySchema);
