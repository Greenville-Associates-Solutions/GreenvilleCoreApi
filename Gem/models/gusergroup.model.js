// Gem/models/gusergroup.model.js — port of analyticsgen4v5/GemModels/Gusergroup.cs (GEMAPI.Models.Gusergroup).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gusergroupSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    groupname: { type: String, trim: true, default: null },
    groupid: { type: String, trim: true, default: null },
    region: { type: Number, default: null }
  },
  { collection: "Gusergroups" }
);
gusergroupSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gusergroup || mongoose.model("Gusergroup", gusergroupSchema);
