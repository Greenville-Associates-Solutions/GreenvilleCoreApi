// Security/models/emailfailurelog.model.js — port of analyticsgen4v5/SecurityModels/Emailfailurelog.cs
// (Enterprise.Models.Emailfailurelog). Model only - the C# source has no matching controller either, so this
// has no REST surface (see Security/ port notes); kept so other server-side code can write to it if needed.
const mongoose = require("mongoose");

const emailfailurelogSchema = new mongoose.Schema(
  {
    userid: { type: Number, required: true },
    useremail: { type: String, trim: true },
    subject: { type: String, trim: true },
    errorMessage: { type: String },
    failedAt: { type: String },
    retryCount: { type: Number },
    resolved: { type: Number }
  },
  { collection: "Emailfailurelogs" }
);

module.exports = mongoose.models.Emailfailurelog || mongoose.model("Emailfailurelog", emailfailurelogSchema);
