// EIS/models/hr_pto.model.js — port of analyticsgen4v5/BusinessModels/HR_PTO.cs (Enterprise.Models.HR_PTO).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const hr_ptoSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    pTOID: { type: Number, default: null },
    employeeID: { type: String, trim: true, default: null },
    description: { type: String, trim: true, default: null },
    startingBalance: { type: Number, default: null },
    currentBalance: { type: Number, default: null },
    calendarYear: { type: Number, default: null }
  },
  { collection: "HR_PTOs" }
);
hr_ptoSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.HR_PTO || mongoose.model("HR_PTO", hr_ptoSchema);
