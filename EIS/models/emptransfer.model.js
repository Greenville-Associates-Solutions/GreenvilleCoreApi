// EIS/models/emptransfer.model.js — port of analyticsgen4v5/BusinessModels/Emptransfer.cs (Enterprise.Models.Emptransfer).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const emptransferSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    empid: { type: String, trim: true, default: null },
    siteidstart: { type: Number, default: null },
    siteidend: { type: Number, default: null },
    approverid: { type: Number, default: null },
    daterequested: { type: Date, default: null },
    dateapproved: { type: Date, default: null }
  },
  { collection: "Emptransfers" }
);
emptransferSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Emptransfer || mongoose.model("Emptransfer", emptransferSchema);
