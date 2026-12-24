// Business/models/companyregistration.model.js — port of analyticsgen4v5/Models/CompanyRegistration.cs
// (Enterprise.Models.CompanyRegistration). totalSharesAuthorized is read-only here - only
// companyregistrationevent.controller.js's recompute helper sets it.
const mongoose = require("mongoose");

const companyRegistrationSchema = new mongoose.Schema(
  {
    companyId: { type: String, required: true, trim: true, unique: true },
    companyName: { type: String, trim: true },
    addressId: { type: String, trim: true, default: null }, // optional link to Address - not yet ported
    hqAddressLine1: { type: String, trim: true },
    hqAddressLine2: { type: String, trim: true },
    hqCity: { type: String, trim: true },
    hqState: { type: String, trim: true },
    hqZip: { type: String, trim: true },
    totalSharesAuthorized: { type: Number, default: 0 },
    notes: { type: String }
  },
  { collection: "CompanyRegistrations" }
);

module.exports = mongoose.models.CompanyRegistration || mongoose.model("CompanyRegistration", companyRegistrationSchema);
