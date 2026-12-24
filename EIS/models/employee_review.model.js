// EIS/models/employee_review.model.js — port of analyticsgen4v5/BusinessModels/Employee_review.cs (Enterprise.Models.Employee_review).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const employee_reviewSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    employeefullname: { type: String, trim: true, default: null },
    reviewdate: { type: String, trim: true, default: null },
    reviewgivendate: { type: String, trim: true, default: null },
    reviewdetails: { type: String, trim: true, default: null },
    calendaryear: { type: String, trim: true, default: null },
    notesondelivery: { type: String, trim: true, default: null },
    reviewurl: { type: String, trim: true, default: null }
  },
  { collection: "Employee_reviews" }
);
employee_reviewSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Employee_review || mongoose.model("Employee_review", employee_reviewSchema);
