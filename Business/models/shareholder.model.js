// Business/models/shareholder.model.js — port of analyticsgen4v5/Models/Shareholder.cs (Enterprise.Models.Shareholder).
const mongoose = require("mongoose");

const shareholderSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    addressId: { type: String, trim: true }, // FK to Address - not yet ported on this side, kept as a plain id
    taxId: { type: String, trim: true },
    isForeign: { type: Boolean, default: false }
  },
  { collection: "Shareholders" }
);

module.exports = mongoose.models.Shareholder || mongoose.model("Shareholder", shareholderSchema);
