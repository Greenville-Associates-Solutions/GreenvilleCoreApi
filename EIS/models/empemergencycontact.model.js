// EIS/models/empemergencycontact.model.js — port of analyticsgen4v5/Models/Empemergencycontact.cs (Enterprise.Models.Empemergencycontact).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const empemergencycontactSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    employeeid: { type: String, trim: true, default: null },
    contactID: { type: Number, default: null },
    contactName: { type: String, trim: true, default: null },
    relationship: { type: String, trim: true, default: null },
    cellPhone: { type: String, trim: true, default: null },
    homePhone: { type: String, trim: true, default: null },
    workPhone: { type: String, trim: true, default: null },
    actionCode: { type: String, trim: true, default: null }
  },
  { collection: "Empemergencycontacts" }
);
empemergencycontactSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Empemergencycontact || mongoose.model("Empemergencycontact", empemergencycontactSchema);
