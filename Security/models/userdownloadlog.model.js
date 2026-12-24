// Security/models/userdownloadlog.model.js — port of analyticsgen4v5/SecurityControllers/Z15Downloadlogs.cs's
// UserDownloadLog entity (the model lives outside SecurityModels/ in the C# source, alongside the controller).
// Not the same entity as the existing models/downloadlog.js ("DownloadLog") - that's a different, Node-native
// feature (downloadsource/date/referralsource) with no C# counterpart; kept separate under this name so the
// two never collide.
const mongoose = require("mongoose");

const userDownloadLogSchema = new mongoose.Schema(
  {
    username: { type: String, trim: true },
    uid: { type: Number },
    userEmail: { type: String, trim: true },
    fileName: { type: String, trim: true },
    filePath: { type: String, trim: true },
    fileSizeBytes: { type: Number },
    contentType: { type: String, trim: true },
    sourceApplication: { type: String, trim: true },
    downloadMethod: { type: String, trim: true },
    userIPAddress: { type: String, trim: true },
    userLocation: { type: String, trim: true },
    userAgent: { type: String },
    successful: { type: Boolean, default: false },
    failureReason: { type: String },
    downloadDateTime: { type: Date }
  },
  { collection: "UserDownloadLogs" }
);

module.exports = mongoose.models.UserDownloadLog || mongoose.model("UserDownloadLog", userDownloadLogSchema);
