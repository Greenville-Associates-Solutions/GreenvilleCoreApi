// Gem/models/ginstance.model.js — port of analyticsgen4v5/GemModels/Ginstance.cs (GEMAPI.Models.Ginstance).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const ginstanceSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    custid: { type: String, trim: true, default: null },
    ncrid: { type: String, trim: true, default: null },
    dynamicsid: { type: String, trim: true, default: null },
    oracleid: { type: String, trim: true, default: null },
    buscontactid: { type: Number, default: null },
    techcontactid: { type: String, trim: true, default: null },
    techcontactemail: { type: String, trim: true, default: null },
    region: { type: String, trim: true, default: null }
  },
  { collection: "Ginstances" }
);
ginstanceSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Ginstance || mongoose.model("Ginstance", ginstanceSchema);
