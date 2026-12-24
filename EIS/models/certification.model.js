// EIS/models/certification.model.js — port of analyticsgen4v5/Models/Certification.cs (Enterprise.Models.Certification).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const certificationSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    employee: { type: Number, default: null },
    employeeid: { type: String, trim: true, default: null },
    certname: { type: String, trim: true, default: null },
    revision: { type: String, trim: true, default: null },
    certdate: { type: Date, default: null },
    revisedate: { type: Date, default: null },
    bu: { type: Number, default: null },
    comments: { type: String, trim: true, default: null },
    certificationbloburl: { type: String, trim: true, default: null },
    certlevel: { type: String, trim: true, default: null },
    userid: { type: Number, default: null },
    fullname: { type: String, trim: true, default: null },
    certype: { type: Number, default: null },
    employeeidasinteger: { type: Number, default: null },
    companyid: { type: Number, default: null },
    employeeEmail: { type: String, trim: true, default: null },
    regionid: { type: Number, default: null },
    managerid: { type: Number, default: null },
    branchid: { type: Number, default: null }
  },
  { collection: "Certifications" }
);
certificationSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Certification || mongoose.model("Certification", certificationSchema);
