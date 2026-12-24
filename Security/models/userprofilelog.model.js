// Security/models/userprofilelog.model.js — port of analyticsgen4v5/SecurityModels/Z9UserProfileLog.cs (Enterprise.Models.UserProfileLog).
const mongoose = require("mongoose");

const userProfileLogSchema = new mongoose.Schema(
  {
    description: { type: String },
    uid: { type: Number, required: true },
    userId: { type: String, required: true, trim: true },
    dateCreated: { type: Date, required: true },
    notificationType: { type: String, trim: true },
    notificationTimestamp: { type: Date },
    notificationDestination: { type: String, trim: true }
  },
  { collection: "UserProfileLogs" }
);

module.exports = mongoose.models.UserProfileLog || mongoose.model("UserProfileLog", userProfileLogSchema);
