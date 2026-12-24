// Gem/models/gemployee.model.js — port of analyticsgen4v5/GemModels/Gemployee.cs (GEMAPI.Models.Gemployee).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gemployeeSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    employeeid: { type: String, trim: true, default: null },
    fullname: { type: String, trim: true, default: null },
    primarysite: { type: String, trim: true, default: null },
    homeoffice: { type: String, trim: true, default: null }
  },
  { collection: "Gemployees" }
);
gemployeeSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gemployee || mongoose.model("Gemployee", gemployeeSchema);
