// EIS/models/employeepayrate.model.js — port of analyticsgen4v5/BusinessModels/Employeepayrate.cs (Enterprise.Models.Employeepayrate).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const employeepayrateSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    payrateid: { type: Number, default: null },
    employeeid: { type: String, trim: true, default: null },
    payFrequency: { type: String, trim: true, default: null },
    baseAutoPay: { type: String, trim: true, default: null },
    defaultHours: { type: Number, default: null },
    currentAnnualSalary: { type: Number, default: null },
    rateCode: { type: String, trim: true, default: null },
    rateAmount: { type: Number, default: null },
    ratePer: { type: String, trim: true, default: null },
    rateSalary: { type: Number, default: null },
    rateStartDate: { type: Date, default: null },
    rateEndDate: { type: Date, default: null },
    department: { type: String, trim: true, default: null },
    jobCode: { type: String, trim: true, default: null },
    payGrade: { type: String, trim: true, default: null },
    shift: { type: String, trim: true, default: null },
    otherAllocations: { type: String, trim: true, default: null },
    bu: { type: String, trim: true, default: null },
    instanceid: { type: String, trim: true, default: null }
  },
  { collection: "Employeepayrates" }
);
employeepayrateSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Employeepayrate || mongoose.model("Employeepayrate", employeepayrateSchema);
