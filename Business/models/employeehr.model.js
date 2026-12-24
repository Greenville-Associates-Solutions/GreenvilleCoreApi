// Business/models/employeehr.model.js — port of analyticsgen4v5/BusinessModels/EmployeesPayroll.cs (Enterprise.Models.EmployeeHR).
// In the C# source this is a SQL view over Employee + payroll data; ported here as its own thin collection
// since no payroll source exists on the Node side yet to view over.
const mongoose = require("mongoose");

const employeeHRSchema = new mongoose.Schema(
  {
    employeeId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    username: { type: String, required: true, trim: true },
    socialSecurityNo: { type: String, trim: true, default: null },
    salary: { type: Number, default: null },
    totalStockOptions: { type: Number, default: null }
  },
  { collection: "EmployeeHR" }
);
employeeHRSchema.index({ employeeId: 1 }, { unique: true });
employeeHRSchema.index({ username: 1 });

module.exports = mongoose.models.EmployeeHR || mongoose.model("EmployeeHR", employeeHRSchema);
