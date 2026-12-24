// EIS/models/employeevacination.model.js — port of analyticsgen4v5/BusinessModels/Employeevacination.cs (Enterprise.Models.Employeevacination).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const employeevacinationSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    employeeID: { type: String, trim: true, default: null },
    bu: { type: String, trim: true, default: null },
    instanceid: { type: String, trim: true, default: null },
    vaccinationDate: { type: Date, default: null },
    vaccinationDescription: { type: String, trim: true, default: null },
    providerDetails: { type: String, trim: true, default: null },
    expirationDate: { type: Date, default: null }
  },
  { collection: "Employeevacinations" }
);
employeevacinationSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Employeevacination || mongoose.model("Employeevacination", employeevacinationSchema);
