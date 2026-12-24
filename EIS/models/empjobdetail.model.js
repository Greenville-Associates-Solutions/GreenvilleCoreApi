// EIS/models/empjobdetail.model.js — port of analyticsgen4v5/BusinessModels/Empjobdetail.cs (Enterprise.Models.Empjobdetail).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const empjobdetailSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    empid: { type: String, trim: true, default: null },
    bu: { type: String, trim: true, default: null },
    siteid: { type: Number, default: null },
    department: { type: String, trim: true, default: null },
    pay: { type: Number, default: null },
    payGroup: { type: String, trim: true, default: null },
    clockBadgeNumber: { type: String, trim: true, default: null },
    tipped: { type: Boolean, default: null },
    position: { type: String, trim: true, default: null },
    jobTitle: { type: String, trim: true, default: null },
    positionCode: { type: String, trim: true, default: null },
    jobCode: { type: String, trim: true, default: null },
    supervisor: { type: String, trim: true, default: null },
    eEOClass: { type: String, trim: true, default: null },
    workComp: { type: String, trim: true, default: null },
    unionAffiliation: { type: String, trim: true, default: null },
    applicationDate: { type: Date, default: null }
  },
  { collection: "Empjobdetails" }
);
empjobdetailSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Empjobdetail || mongoose.model("Empjobdetail", empjobdetailSchema);
