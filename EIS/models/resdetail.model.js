// EIS/models/resdetail.model.js — port of analyticsgen4v5/Models/Resdetail.cs (Enterprise.Models.Resdetail).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const resdetailSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    descr: { type: String, trim: true, default: null },
    category: { type: String, trim: true, default: null },
    startdate: { type: String, trim: true, default: null },
    enddate: { type: String, trim: true, default: null },
    certauthority: { type: String, trim: true, default: null },
    status: { type: String, trim: true, default: null },
    emplid: { type: Number, default: null },
    location: { type: String, trim: true, default: null },
    userid: { type: Number, default: null },
    employee: { type: Number, default: null },
    fullname: { type: String, trim: true, default: null }
  },
  { collection: "Resdetails" }
);
resdetailSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Resdetail || mongoose.model("Resdetail", resdetailSchema);
