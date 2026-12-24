// Business/models/glsummary.model.js — port of analyticsgen4v5/Models/GLSummary.cs (Enterprise.Models.GLSummary).
// Q1-Q4/Annual are server-computed only (close/:id/:period) - never accepted from a request.
const mongoose = require("mongoose");

const glSummarySchema = new mongoose.Schema(
  {
    year: { type: Number, required: true },
    accountId: { type: mongoose.Schema.Types.ObjectId, ref: "ChartOfAccount", required: true },
    subAccountId: { type: mongoose.Schema.Types.ObjectId, ref: "ChartOfAccount", default: null },
    jan: { type: Number }, feb: { type: Number }, mar: { type: Number },
    apr: { type: Number }, may: { type: Number }, jun: { type: Number },
    jul: { type: Number }, aug: { type: Number }, sep: { type: Number },
    oct: { type: Number }, nov: { type: Number }, dec: { type: Number },
    q1: { type: Number, default: null },
    q2: { type: Number, default: null },
    q3: { type: Number, default: null },
    q4: { type: Number, default: null },
    annual: { type: Number, default: null },
    companyId: { type: String, trim: true },
    companyName: { type: String, trim: true }
  },
  { collection: "GLSummaries" }
);
glSummarySchema.index({ year: 1, accountId: 1, subAccountId: 1 }, { unique: true });

module.exports = mongoose.models.GLSummary || mongoose.model("GLSummary", glSummarySchema);
