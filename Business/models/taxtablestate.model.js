// Business/models/taxtablestate.model.js — port of analyticsgen4v5/BusinessModels/TaxtableState.cs (Enterprise.Models.TaxtableState).
const mongoose = require("mongoose");

const taxtableStateSchema = new mongoose.Schema(
  {
    state: { type: String, required: true, trim: true },
    year: { type: Number, required: true },
    corporateTaxRate: { type: Number },
    individualTaxRate: { type: Number },
    salesTaxRate: { type: Number }
  },
  { collection: "TaxtableStates" }
);
taxtableStateSchema.index({ state: 1, year: 1 }, { unique: true });

module.exports = mongoose.models.TaxtableState || mongoose.model("TaxtableState", taxtableStateSchema);
