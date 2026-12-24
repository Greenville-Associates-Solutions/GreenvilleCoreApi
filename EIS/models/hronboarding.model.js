// EIS/models/hronboarding.model.js — port of analyticsgen4v5/BusinessModels/HROnboarding.cs (Enterprise.Models.HROnboarding).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const hronboardingSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    onboardingID: { type: Number, default: null },
    applicationID: { type: Number, default: null },
    assignedEmployeeID: { type: String, trim: true, default: null },
    everifyTransactionID: { type: String, trim: true, default: null },
    streetAddress: { type: String, trim: true, default: null },
    city: { type: String, trim: true, default: null },
    state: { type: String, trim: true, default: null },
    zipCode: { type: String, trim: true, default: null },
    country: { type: String, trim: true, default: null }
  },
  { collection: "HROnboardings" }
);
hronboardingSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.HROnboarding || mongoose.model("HROnboarding", hronboardingSchema);
