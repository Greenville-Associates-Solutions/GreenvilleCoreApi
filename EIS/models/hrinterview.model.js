// EIS/models/hrinterview.model.js — port of analyticsgen4v5/BusinessModels/HRInterview.cs (Enterprise.Models.HRInterview).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const hrinterviewSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    interviewID: { type: Number, default: null },
    applicationID: { type: Number, default: null },
    manager1ReviewEmployeeID: { type: Number, default: null },
    manager2ReviewEmployeeID: { type: Number, default: null },
    interviewNotes: { type: String, trim: true, default: null },
    secondInterviewRequired: { type: Boolean, default: null },
    firstInterviewDate: { type: Date, default: null },
    firstRescheduledDate: { type: Date, default: null },
    firstRescheduledApprovedDate: { type: Date, default: null },
    secondInterviewDate: { type: Date, default: null },
    noShowNoCall: { type: Boolean, default: null },
    setForOnboarding: { type: Boolean, default: null },
    onboardingID: { type: Number, default: null },
    fullname: { type: String, trim: true, default: null }
  },
  { collection: "HRInterviews" }
);
hrinterviewSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.HRInterview || mongoose.model("HRInterview", hrinterviewSchema);
