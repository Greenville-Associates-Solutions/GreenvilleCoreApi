// EIS/models/empdirectdepositinfo.model.js — port of analyticsgen4v5/Models/Empdirectdepositinfo.cs (Enterprise.Models.Empdirectdepositinfo).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const empdirectdepositinfoSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    employeeid: { type: String, trim: true, default: null },
    ddid: { type: Number, default: null },
    bankName: { type: String, trim: true, default: null },
    bankRoutingNumber: { type: String, trim: true, default: null },
    bankAccountNumber: { type: String, trim: true, default: null },
    accountType: { type: String, trim: true, default: null },
    depositAmount: { type: Number, default: null },
    depositPercent: { type: Number, default: null },
    isPrimary: { type: Boolean, default: null },
    startDate: { type: Date, default: null },
    endDate: { type: Date, default: null },
    bu: { type: String, trim: true, default: null },
    instanceid: { type: String, trim: true, default: null }
  },
  { collection: "Empdirectdepositinfos" }
);
empdirectdepositinfoSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Empdirectdepositinfo || mongoose.model("Empdirectdepositinfo", empdirectdepositinfoSchema);
