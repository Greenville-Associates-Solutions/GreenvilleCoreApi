// Business/models/taxtableu.model.js — port of analyticsgen4v5/BusinessModels/TaxtableU.cs (Enterprise.Models.TaxtableU).
const mongoose = require("mongoose");

const taxtableUSchema = new mongoose.Schema(
  {
    year: { type: Number, required: true, unique: true },
    uscorporateratetop: { type: Number },
    uscorporateratemiddle: { type: Number },
    uscorporateratelow: { type: Number },
    uspersonallow: { type: Number },
    uspersonalmiddle: { type: Number },
    uspersonalhigh: { type: Number }
  },
  { collection: "TaxtableUs" }
);

module.exports = mongoose.models.TaxtableU || mongoose.model("TaxtableU", taxtableUSchema);
