// EIS/models/certcompliance.model.js — port of analyticsgen4v5/Models/Certcompliance.cs (Enterprise.Models.Certcompliance).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const certcomplianceSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    certificateid: { type: Number, default: null },
    certificatename: { type: String, trim: true, default: null },
    bu: { type: Number, default: null },
    branchid: { type: Number, default: null },
    managerid: { type: Number, default: null },
    regionid: { type: Number, default: null },
    companyid: { type: Number, default: null },
    compliancedate: { type: Date, default: null },
    warningdate: { type: Date, default: null },
    warningacknowledged: { type: Number, default: null },
    responsiblepartyid: { type: Number, default: null },
    complianceid: { type: String, trim: true, default: null },
    projectid: { type: String, trim: true, default: null },
    customerid: { type: String, trim: true, default: null },
    vendorid: { type: String, trim: true, default: null },
    compsource: { type: String, trim: true, default: null }
  },
  { collection: "Certcompliances" }
);
certcomplianceSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Certcompliance || mongoose.model("Certcompliance", certcomplianceSchema);
