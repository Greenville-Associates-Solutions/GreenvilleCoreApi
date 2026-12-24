// EIS/models/empdependent.model.js — port of analyticsgen4v5/Models/Empdependent.cs (Enterprise.Models.Empdependent).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const empdependentSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    employeeID: { type: String, trim: true, default: null },
    dependentID: { type: Number, default: null },
    firstName: { type: String, trim: true, default: null },
    middleName: { type: String, trim: true, default: null },
    lastName: { type: String, trim: true, default: null },
    relationship: { type: String, trim: true, default: null },
    gender: { type: String, trim: true, default: null },
    address1: { type: String, trim: true, default: null },
    address2: { type: String, trim: true, default: null },
    city: { type: String, trim: true, default: null },
    state: { type: String, trim: true, default: null },
    zip: { type: String, trim: true, default: null },
    country: { type: String, trim: true, default: null },
    sSN: { type: String, trim: true, default: null },
    birthDate: { type: Date, default: null },
    telephone: { type: String, trim: true, default: null }
  },
  { collection: "Empdependents" }
);
empdependentSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Empdependent || mongoose.model("Empdependent", empdependentSchema);
