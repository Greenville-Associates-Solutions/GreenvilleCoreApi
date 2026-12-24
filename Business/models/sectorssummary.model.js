// Business/models/sectorssummary.model.js — port of analyticsgen4v5/BusinessModels/Sectorssummary.cs (Enterprise.Models.Sectorssummary).
const mongoose = require("mongoose");

const sectorssummarySchema = new mongoose.Schema(
  {
    company: { type: String, trim: true, default: null },
    ticker: { type: String, trim: true, default: null },
    sector: { type: String, trim: true, default: null },
    avgdividend: { type: Number, default: null },
    totaldividends: { type: Number, default: null },
    priceStart: { type: Number, default: null },
    priceEnd: { type: Number, default: null },
    change: { type: Number, default: null },
    totalreturn: { type: Number, default: null },
    totalreturnover10: { type: Number, default: null },
    shares500: { type: Number, default: null },
    totalspend: { type: Number, default: null },
    fiveyearequityproj: { type: Number, default: null },
    fiveyeardivproj: { type: Number, default: null },
    totalfiveyearview: { type: Number, default: null },
    selected: { type: String, trim: true, default: null },
    useridasstring: { type: String, trim: true, default: null },
    userid: { type: Number, default: null },
    instanceId: { type: String, trim: true, default: null },
    region: { type: String, trim: true, default: null },
    instance: { type: String, trim: true, default: null }
  },
  { collection: "Sectorssummaries" }
);

module.exports = mongoose.models.Sectorssummary || mongoose.model("Sectorssummary", sectorssummarySchema);
