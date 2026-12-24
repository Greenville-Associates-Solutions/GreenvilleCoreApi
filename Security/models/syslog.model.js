// Security/models/syslog.model.js — port of analyticsgen4v5/SecurityModels/Z11Syslog.cs (Enterprise.Models.Syslog).
const mongoose = require("mongoose");

const syslogSchema = new mongoose.Schema(
  {
    logDate: { type: Date, required: true },
    logLevel: { type: String, trim: true },
    source: { type: String, trim: true },
    message: { type: String },
    exception: { type: String },
    stackTrace: { type: String },
    username: { type: String, trim: true },
    machineName: { type: String, trim: true },
    ipAddress: { type: String, trim: true },
    additionalData: { type: String },
    exceptionMessage: { type: String }
  },
  { collection: "Syslogs" }
);

module.exports = mongoose.models.Syslog || mongoose.model("Syslog", syslogSchema);
