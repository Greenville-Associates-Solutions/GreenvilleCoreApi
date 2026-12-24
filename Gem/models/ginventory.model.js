// Gem/models/ginventory.model.js — port of analyticsgen4v5/GemModels/Ginventory.cs (GEMAPI.Models.Ginventory).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const ginventorySchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    inventoryid: { type: String, trim: true, default: null },
    inventorytype: { type: Number, default: null },
    description: { type: String, trim: true, default: null },
    serialnumber: { type: String, trim: true, default: null },
    region: { type: String, trim: true, default: null },
    insertdate: { type: String, trim: true, default: null },
    instanceid: { type: Number, default: null },
    custid: { type: Number, default: null },
    siteid: { type: Number, default: null },
    qtyonhand: { type: Number, default: null },
    qtyonorder: { type: Number, default: null },
    qtybackordered: { type: Number, default: null },
    oracleinvid: { type: String, trim: true, default: null },
    dynamicsinvid: { type: String, trim: true, default: null },
    ncrinvid: { type: String, trim: true, default: null },
    mgdContractid: { type: String, trim: true, default: null },
    mgdVendor: { type: String, trim: true, default: null },
    mgdActivestatus: { type: String, trim: true, default: null },
    mgdBillingclass: { type: String, trim: true, default: null },
    mgdStartdate: { type: String, trim: true, default: null },
    mgdEnddate: { type: String, trim: true, default: null },
    mgdWarningdate: { type: String, trim: true, default: null },
    mgdNotifyEmail: { type: String, trim: true, default: null },
    mgdNotifySms: { type: String, trim: true, default: null }
  },
  { collection: "Ginventories" }
);
ginventorySchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Ginventory || mongoose.model("Ginventory", ginventorySchema);
