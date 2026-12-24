// Gem/models/gchange.model.js — port of analyticsgen4v5/GemModels/Gchange.cs (GEMAPI.Models.Gchange).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gchangeSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    changeid: { type: Number, default: null },
    workeffortsize: { type: String, trim: true, default: null },
    busunit: { type: String, trim: true, default: null },
    engineerid: { type: String, trim: true, default: null },
    description: { type: String, trim: true, default: null },
    status: { type: String, trim: true, default: null },
    approvalid: { type: String, trim: true, default: null },
    changestart: { type: Date, default: null },
    changeend: { type: Date, default: null },
    holdinfo: { type: String, trim: true, default: null },
    comments: { type: String, trim: true, default: null },
    inventoryid: { type: String, trim: true, default: null },
    instanceid: { type: String, trim: true, default: null }
  },
  { collection: "Gchanges" }
);
gchangeSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gchange || mongoose.model("Gchange", gchangeSchema);
