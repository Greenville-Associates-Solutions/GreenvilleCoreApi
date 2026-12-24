// EIS/models/emppayrolldeduction.model.js — port of analyticsgen4v5/BusinessModels/Emppayrolldeduction.cs (Enterprise.Models.Emppayrolldeduction).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const emppayrolldeductionSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    employeeid: { type: String, trim: true, default: null },
    deductionid: { type: Number, default: null },
    deductionType: { type: String, trim: true, default: null },
    deductionCode: { type: String, trim: true, default: null },
    deductionAmount: { type: Number, default: null },
    deductionPercent: { type: Number, default: null },
    isPreTax: { type: Boolean, default: null },
    startDate: { type: Date, default: null },
    endDate: { type: Date, default: null },
    isActive: { type: Boolean, default: null },
    bu: { type: String, trim: true, default: null },
    instanceid: { type: String, trim: true, default: null }
  },
  { collection: "Emppayrolldeductions" }
);
emppayrolldeductionSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Emppayrolldeduction || mongoose.model("Emppayrolldeduction", emppayrolldeductionSchema);
