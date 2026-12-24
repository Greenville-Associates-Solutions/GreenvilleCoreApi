// EIS/models/empprofile.model.js — port of analyticsgen4v5/BusinessModels/Empprofile.cs (Enterprise.Models.Empprofile).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const empprofileSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    employeeid: { type: String, trim: true, default: null },
    firstName: { type: String, trim: true, default: null },
    middleName: { type: String, trim: true, default: null },
    lastName: { type: String, trim: true, default: null },
    salutation: { type: String, trim: true, default: null },
    nickname: { type: String, trim: true, default: null },
    priorLastName: { type: String, trim: true, default: null },
    suffix: { type: String, trim: true, default: null },
    sSN: { type: String, trim: true, default: null },
    birthDate: { type: Date, default: null },
    gender: { type: String, trim: true, default: null },
    ethnicity: { type: String, trim: true, default: null },
    maritalStatus: { type: String, trim: true, default: null },
    disabilityStatus: { type: String, trim: true, default: null },
    veteranStatus: { type: String, trim: true, default: null },
    employeeStatus: { type: String, trim: true, default: null },
    hireDate: { type: Date, default: null },
    rehireDate: { type: Date, default: null },
    termDate: { type: Date, default: null },
    adjustedSeniorityDate: { type: Date, default: null },
    lengthOfService: { type: Number, default: null },
    address1: { type: String, trim: true, default: null },
    address2: { type: String, trim: true, default: null },
    city: { type: String, trim: true, default: null },
    state: { type: String, trim: true, default: null },
    zip: { type: String, trim: true, default: null },
    county: { type: String, trim: true, default: null },
    country: { type: String, trim: true, default: null },
    homePhone: { type: String, trim: true, default: null },
    workPhone: { type: String, trim: true, default: null },
    workPhoneExt: { type: String, trim: true, default: null },
    cellPhone: { type: String, trim: true, default: null },
    workEmail: { type: String, trim: true, default: null },
    personalEmail: { type: String, trim: true, default: null },
    employmentType: { type: String, trim: true, default: null },
    bu: { type: String, trim: true, default: null },
    instanceid: { type: Number, default: null },
    payrollcompid: { type: String, trim: true, default: null },
    payroll_subcompid: { type: String, trim: true, default: null }
  },
  { collection: "Empprofiles" }
);
empprofileSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Empprofile || mongoose.model("Empprofile", empprofileSchema);
