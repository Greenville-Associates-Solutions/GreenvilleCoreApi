// EIS/models/proclassesdetail.model.js — port of analyticsgen4v5/BusinessModels/Proclassesdetail.cs (Enterprise.Models.Proclassesdetail).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const proclassesdetailSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    classid: { type: String, trim: true, default: null },
    vendorid: { type: String, trim: true, default: null },
    instructorid: { type: Number, default: null },
    trainsiteid: { type: Number, default: null },
    technicalcontactname: { type: String, trim: true, default: null },
    technicalcontactemail: { type: String, trim: true, default: null },
    technicalcontactphone: { type: String, trim: true, default: null },
    providername: { type: String, trim: true, default: null },
    description: { type: String, trim: true, default: null },
    startdate: { type: Date, default: null },
    enddate: { type: Date, default: null },
    comments: { type: String, trim: true, default: null }
  },
  { collection: "Proclassesdetails" }
);
proclassesdetailSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Proclassesdetail || mongoose.model("Proclassesdetail", proclassesdetailSchema);
