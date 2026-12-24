// Gem/models/gitsm.model.js — port of analyticsgen4v5/GemModels/Gitsm.cs (GEMAPI.Models.Gitsm).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gitsmSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    ticketid: { type: Number, default: null },
    custid: { type: String, trim: true, default: null },
    oracleid: { type: String, trim: true, default: null },
    dynamicsid: { type: String, trim: true, default: null },
    summary: { type: String, trim: true, default: null },
    priority: { type: String, trim: true, default: null },
    res1: { type: String, trim: true, default: null },
    res2: { type: String, trim: true, default: null },
    res3: { type: String, trim: true, default: null },
    res4: { type: String, trim: true, default: null },
    ticketstatus: { type: String, trim: true, default: null },
    opendate: { type: Date, default: null },
    closedate: { type: Date, default: null }
  },
  { collection: "Gitsms" }
);
gitsmSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gitsm || mongoose.model("Gitsm", gitsmSchema);
