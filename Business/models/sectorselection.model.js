// Business/models/sectorselection.model.js — port of analyticsgen4v5/BusinessModels/SectorSelectionsProposals.cs (Enterprise.Models.SectorSelection).
// customerId references Enterprise.Models.Customer (root Models/Customer.cs), which has no Node port yet -
// stored as a plain number, not an ObjectId ref, until that entity exists on this side.
const mongoose = require("mongoose");

const sectorSelectionSchema = new mongoose.Schema(
  {
    sectorsSummaryId: { type: mongoose.Schema.Types.ObjectId, ref: "Sectorssummary", required: true },
    analystId: { type: mongoose.Schema.Types.ObjectId, ref: "Analyst", default: null },
    customerId: { type: Number, default: null },
    selectedAt: { type: Date, required: true, default: Date.now }
  },
  { collection: "SectorSelections" }
);
sectorSelectionSchema.index({ sectorsSummaryId: 1 });

module.exports = mongoose.models.SectorSelection || mongoose.model("SectorSelection", sectorSelectionSchema);
