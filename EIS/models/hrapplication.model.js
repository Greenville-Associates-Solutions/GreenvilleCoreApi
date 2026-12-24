// EIS/models/hrapplication.model.js — port of analyticsgen4v5/BusinessModels/HRApplication.cs (Enterprise.Models.HRApplication).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const hrapplicationSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    applicationID: { type: Number, default: null },
    firstName: { type: String, trim: true, default: null },
    lastName: { type: String, trim: true, default: null },
    email: { type: String, trim: true, default: null },
    cellPhone: { type: String, trim: true, default: null },
    homePhone: { type: String, trim: true, default: null },
    streetAddress: { type: String, trim: true, default: null },
    city: { type: String, trim: true, default: null },
    state: { type: String, trim: true, default: null },
    zipCode: { type: String, trim: true, default: null },
    country: { type: String, trim: true, default: null },
    linkedInURL: { type: String, trim: true, default: null },
    resumeBlobURL: { type: String, trim: true, default: null },
    sSN: { type: String, trim: true, default: null },
    prohibitedFromFutureActions: { type: Boolean, default: null },
    applicationDate: { type: Date, default: null },
    applicationStatus: { type: String, trim: true, default: null }
  },
  { collection: "HRApplications" }
);
hrapplicationSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.HRApplication || mongoose.model("HRApplication", hrapplicationSchema);
