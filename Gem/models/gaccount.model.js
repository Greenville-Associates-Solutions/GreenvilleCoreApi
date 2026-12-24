// Gem/models/gaccount.model.js — port of analyticsgen4v5/GemModels/Gaccount.cs (GEMAPI.Models.Gaccount).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gaccountSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    accountname: { type: String, trim: true, default: null },
    companyid: { type: Number, default: null },
    wholesalevendorid: { type: Number, default: null }
  },
  { collection: "Gaccounts" }
);
gaccountSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gaccount || mongoose.model("Gaccount", gaccountSchema);
