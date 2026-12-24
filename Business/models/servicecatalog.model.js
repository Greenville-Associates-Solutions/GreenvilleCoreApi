// Business/models/servicecatalog.model.js — port of analyticsgen4v5/Models/ServiceCatalog.cs
// (Enterprise.Models.ServiceCatalog). The distinct service offerings UserServices can assign to a user.
const mongoose = require("mongoose");

const serviceCatalogSchema = new mongoose.Schema(
  {
    serviceCode: { type: String, required: true, trim: true }, // unique, e.g. "IM_BUSINESS"
    serviceName: { type: String, required: true, trim: true },
    category: { type: String, trim: true },
    description: { type: String },
    rate: { type: Number, default: 0 },
    billingCycle: { type: String, default: "Monthly" }, // Monthly | Quarterly | Annual | OneTime
    isPremium: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    autoAssign: { type: Boolean, default: false }
  },
  { collection: "ServiceCatalogs" }
);

module.exports = mongoose.models.ServiceCatalog || mongoose.model("ServiceCatalog", serviceCatalogSchema);
