// Business/models/customerasset.model.js — port of analyticsgen4v5/BusinessModels/CustomerAsset.cs (Enterprise.Models.CustomerAsset).
const mongoose = require("mongoose");

const customerAssetSchema = new mongoose.Schema(
  {
    customerHoldingId: { type: mongoose.Schema.Types.ObjectId, ref: "CustomerHoldings", required: true },
    ticker: { type: String, required: true, trim: true },
    securityName: { type: String, trim: true, default: null },
    assetType: { type: String, required: true, trim: true },
    totalShares: { type: Number, required: true },
    purchasePrice: { type: Number, required: true },
    currentPrice: { type: Number, default: null },
    costBasis: { type: Number, required: true },
    currentValue: { type: Number, default: null },
    gainLoss: { type: Number, default: null },
    orderType: { type: String, trim: true, default: null },
    purchaseDate: { type: Date, required: true },
    transactionDate: { type: Date, required: true },
    createdDate: { type: Date, required: true, default: Date.now }
  },
  { collection: "CustomerAssets" }
);
customerAssetSchema.index({ customerHoldingId: 1 });

module.exports = mongoose.models.CustomerAsset || mongoose.model("CustomerAsset", customerAssetSchema);
