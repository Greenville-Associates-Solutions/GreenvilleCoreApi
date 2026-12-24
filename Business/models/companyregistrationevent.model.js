// Business/models/companyregistrationevent.model.js — port of analyticsgen4v5/Models/CompanyRegistrationEvent.cs
// (Enterprise.Models.CompanyRegistrationEvent). Each event records the resulting TOTAL as of that event (not a
// delta) - matching a real Articles of Incorporation amendment.
const mongoose = require("mongoose");

const companyRegistrationEventSchema = new mongoose.Schema(
  {
    companyRegistrationId: { type: mongoose.Schema.Types.ObjectId, ref: "CompanyRegistration", required: true },
    eventDate: { type: Date, required: true },
    eventName: { type: String, required: true, trim: true }, // e.g. "Founding", "Series A amendment"
    totalSharesAuthorized: { type: Number, required: true, default: 0 },
    notes: { type: String }
  },
  { collection: "CompanyRegistrationEvents" }
);

module.exports = mongoose.models.CompanyRegistrationEvent || mongoose.model("CompanyRegistrationEvent", companyRegistrationEventSchema);
