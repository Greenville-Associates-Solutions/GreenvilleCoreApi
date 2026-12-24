// Security/models/superuserlog.model.js — port of analyticsgen4v5/SecurityModels/Z4Superuserlog.cs (Enterprise.Models.Superuserlog).
const mongoose = require("mongoose");

const superuserlogSchema = new mongoose.Schema(
  {
    userid: { type: String, required: true, trim: true },
    date: { type: Date },
    description: { type: String },
    acknowledged: { type: String, trim: true },
    techid: { type: Number },
    managerescid: { type: Number },
    threatlevel: { type: String, trim: true }
  },
  { collection: "Superuserlogs" }
);

module.exports = mongoose.models.Superuserlog || mongoose.model("Superuserlog", superuserlogSchema);
