// EIS/models/certrequirement.model.js — port of analyticsgen4v5/Models/Certrequirement.cs (Enterprise.Models.Certrequirement).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const certrequirementSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    certid: { type: Number, default: null },
    learnid1: { type: Number, default: null },
    learnid2: { type: Number, default: null },
    learnid3: { type: Number, default: null },
    learnid4: { type: Number, default: null },
    learnid5: { type: Number, default: null }
  },
  { collection: "Certrequirements" }
);
certrequirementSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Certrequirement || mongoose.model("Certrequirement", certrequirementSchema);
