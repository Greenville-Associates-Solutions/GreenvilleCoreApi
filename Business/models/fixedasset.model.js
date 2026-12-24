// Business/models/fixedasset.model.js — port of analyticsgen4v5/BusinessModels/FixedAsset.cs (Enterprise.Models.FixedAsset).
const mongoose = require("mongoose");

const fixedAssetSchema = new mongoose.Schema(
  {
    serialNumber: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    vendor: { type: String, required: true, trim: true },
    depreciationPeriodMonths: { type: Number, default: 0 },
    acquiredDate: { type: Date },
    isActive: { type: Boolean, default: true },
    companyId: { type: String, trim: true },
    companyName: { type: String, trim: true }
  },
  { collection: "FixedAssets" }
);
fixedAssetSchema.index({ serialNumber: 1 }, { unique: true });

module.exports = mongoose.models.FixedAsset || mongoose.model("FixedAsset", fixedAssetSchema);
