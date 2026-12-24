// Security/models/sessionlog.model.js — port of analyticsgen4v5/SecurityModels/Z5Sessionlog.cs (Enterprise.Models.Sessionlog).
const mongoose = require("mongoose");

const sessionlogSchema = new mongoose.Schema(
  {
    username: { type: String, trim: true },
    hashid: { type: Number },
    sessionstart: { type: Date },
    sessionend: { type: Date },
    moduleid: { type: String, trim: true },
    description: { type: String }
  },
  { collection: "Sessionlogs" }
);

module.exports = mongoose.models.Sessionlog || mongoose.model("Sessionlog", sessionlogSchema);
