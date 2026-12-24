// Security/models/learnlog.model.js — port of analyticsgen4v5/SecurityModels/Z10Learnlog.cs (Enterprise.Models.Learnlog).
const mongoose = require("mongoose");

const learnlogSchema = new mongoose.Schema(
  {
    description: { type: String },
    category: { type: String, trim: true },
    startdate: { type: String },
    enddate: { type: String },
    certauthority: { type: String, trim: true },
    status: { type: String, trim: true },
    userid: { type: Number },
    employeeidasint: { type: Number },
    employeeid: { type: String, trim: true },
    employee: { type: Number },
    learningmodulesid: { type: Number },
    cataloguesku: { type: String, trim: true },
    fullname: { type: String, trim: true },
    emplid: { type: String, trim: true }
  },
  { collection: "Learnlogs" }
);

module.exports = mongoose.models.Learnlog || mongoose.model("Learnlog", learnlogSchema);
