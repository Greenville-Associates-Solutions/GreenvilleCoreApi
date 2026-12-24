// Audit/models/inventorypollinghistory.model.js — port of analyticsgen4v5/Audit/inventorypollinghistory.model.cs
// (Enterprise.Models.InventoryPollingHistory).
const mongoose = require("mongoose");

const inventoryPollingHistorySchema = new mongoose.Schema(
  {
    inventoryType: { type: String, required: true, trim: true }, // DatabaseServer | WebServer | LoadBalancer | ApiHost | Webpage
    inventoryId: { type: String, required: true, trim: true },
    targetName: { type: String, trim: true },
    host: { type: String, trim: true },
    port: { type: Number },
    lastPoll: { type: Number },
    previousPoll: { type: Number },
    pollDate: { type: Date, required: true },
    previousPollDate: { type: Date },
    status: { type: String, required: true, trim: true }, // Up | Down | Degraded
    errorMessage: { type: String }
  },
  { collection: "InventoryPollingHistories" }
);

module.exports = mongoose.models.InventoryPollingHistory || mongoose.model("InventoryPollingHistory", inventoryPollingHistorySchema);
