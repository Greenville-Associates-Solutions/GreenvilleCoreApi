// EIS/models/certtype.model.js — port of analyticsgen4v5/Models/Certtype.cs (Enterprise.Models.Certtype).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const certtypeSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    description: { type: String, trim: true, default: null }
  },
  { collection: "Certtypes" }
);
certtypeSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Certtype || mongoose.model("Certtype", certtypeSchema);
