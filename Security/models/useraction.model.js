// Security/models/useraction.model.js — port of analyticsgen4v5/SecurityModels/Z3Useraction.cs (Enterprise.Models.Useraction).
const mongoose = require("mongoose");

const useractionSchema = new mongoose.Schema(
  {
    userid: { type: Number },
    description: { type: String },
    acknowledged: { type: Number },
    actionpriority: { type: Number },
    actiondate: { type: String }
  },
  { collection: "Useractions" }
);

module.exports = mongoose.models.Useraction || mongoose.model("Useraction", useractionSchema);
