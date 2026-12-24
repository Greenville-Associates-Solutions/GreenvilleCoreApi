// EIS/models/timesheet.model.js — port of analyticsgen4v5/BusinessModels/Timesheet.cs (Enterprise.Models.Timesheet).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const timesheetSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    timesheetId: { type: Number, default: null },
    employeeId: { type: Number, default: null },
    identityId: { type: String, trim: true, default: null },
    mondayHours: { type: Number, default: null },
    mondayDescription: { type: String, trim: true, default: null },
    tuesdayHours: { type: Number, default: null },
    tuesdayDescription: { type: String, trim: true, default: null },
    wednesdayHours: { type: Number, default: null },
    wednesdayDescription: { type: String, trim: true, default: null },
    thursdayHours: { type: Number, default: null },
    thursdayDescription: { type: String, trim: true, default: null },
    fridayHours: { type: Number, default: null },
    fridayDescription: { type: String, trim: true, default: null },
    saturdayHours: { type: Number, default: null },
    saturdayDescription: { type: String, trim: true, default: null },
    sundayHours: { type: Number, default: null },
    sundayDescription: { type: String, trim: true, default: null },
    totalHours: { type: Number, default: null },
    totalComments: { type: String, trim: true, default: null },
    weekStartDate: { type: Date, default: null },
    createdAt: { type: Date, default: null }
  },
  { collection: "Timesheets" }
);
timesheetSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Timesheet || mongoose.model("Timesheet", timesheetSchema);
