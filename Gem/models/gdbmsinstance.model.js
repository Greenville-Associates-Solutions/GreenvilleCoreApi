// Gem/models/gdbmsinstance.model.js — port of analyticsgen4v5/GemModels/Gdbmsinstance.cs (GEMAPI.Models.Gdbmsinstance).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gdbmsinstanceSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    siteid: { type: Number, default: null },
    description: { type: String, trim: true, default: null },
    vendorid: { type: String, trim: true, default: null },
    techcontactid: { type: Number, default: null },
    sitecontactid: { type: Number, default: null },
    region: { type: Number, default: null },
    instanceid: { type: Number, default: null }
  },
  { collection: "Gdbmsinstances" }
);
gdbmsinstanceSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gdbmsinstance || mongoose.model("Gdbmsinstance", gdbmsinstanceSchema);
