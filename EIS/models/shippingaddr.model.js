// EIS/models/shippingaddr.model.js — port of analyticsgen4v5/Models/Shippingaddr.cs (Enterprise.Models.Shippingaddr).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const shippingaddrSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    line1: { type: String, trim: true, default: null },
    line2: { type: String, trim: true, default: null },
    city: { type: String, trim: true, default: null },
    state: { type: String, trim: true, default: null },
    postalCode: { type: String, trim: true, default: null },
    country: { type: String, trim: true, default: null },
    createdAt: { type: String, trim: true, default: null },
    updatedAt: { type: String, trim: true, default: null }
  },
  { collection: "Shippingaddrs" }
);
shippingaddrSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Shippingaddr || mongoose.model("Shippingaddr", shippingaddrSchema);
