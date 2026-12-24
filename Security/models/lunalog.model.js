// Security/models/lunalog.model.js — port of analyticsgen4v5/SecurityModels/Z13AILunaLog.cs (Enterprise.Models.Lunalog).
const mongoose = require("mongoose");

const lunalogSchema = new mongoose.Schema(
  {
    apiid: { type: Number },
    accessTime: { type: Date },
    queryText: { type: String },
    sourceIpAddress: { type: String, trim: true },
    destinationIpAddress: { type: String, trim: true },
    uid: { type: String, trim: true },
    user1: { type: String, trim: true },
    user2: { type: String, trim: true },
    user3: { type: String, trim: true },
    user4: { type: String, trim: true },
    user5: { type: String, trim: true }
  },
  { collection: "LunaLogs" }
);

module.exports = mongoose.models.Lunalog || mongoose.model("Lunalog", lunalogSchema);
