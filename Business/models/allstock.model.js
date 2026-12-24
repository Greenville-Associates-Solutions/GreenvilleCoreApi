// Business/models/allstock.model.js — port of analyticsgen4v5/BusinessModels/Allstock.cs (Enterprise.Models.Allstock).
// User-scoped stock-tracking row: per-year price/dividend history plus calculated summary fields.
const mongoose = require("mongoose");

const YEARS = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
const priceFields = {};
const divFields = {};
for (const y of YEARS) {
  priceFields[`price${y}`] = { type: Number };
  divFields[`div${y}`] = { type: Number };
}

const allstockSchema = new mongoose.Schema(
  {
    userId: { type: String, trim: true },
    instance: { type: String, trim: true },
    region: { type: String, trim: true },
    company: { type: String, trim: true },
    ticker: { type: String, trim: true },
    ...priceFields,
    ...divFields,
    sector: { type: String, trim: true },
    avgdividend: { type: Number },
    totaldividends: { type: Number },
    priceStart: { type: Number },
    priceEnd: { type: Number },
    change: { type: Number },
    totalreturn: { type: Number },
    totalreturnover10: { type: Number },
    shares500: { type: Number },
    totalspend: { type: Number },
    fiveyearequityproj: { type: Number },
    fiveyeardivproj: { type: Number },
    totalfiveyearview: { type: Number },
    selected: { type: String, trim: true },
    source: { type: String, trim: true }
  },
  { collection: "Allstocks" }
);

module.exports = mongoose.models.Allstock || mongoose.model("Allstock", allstockSchema);
