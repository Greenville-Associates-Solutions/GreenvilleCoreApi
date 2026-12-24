// Business/models/shareholderdetail.model.js — port of analyticsgen4v5/Models/ShareholderDetail.cs
// (Enterprise.Models.ShareholderDetail). How many shares one Shareholder owns of one company in one year.
const mongoose = require("mongoose");

const shareholderDetailSchema = new mongoose.Schema(
  {
    companyId: { type: String, required: true, trim: true },
    companyName: { type: String, trim: true },
    shareholderId: { type: mongoose.Schema.Types.ObjectId, ref: "Shareholder", required: true },
    year: { type: Number, required: true },
    sharesOwned: { type: Number, required: true, default: 0 }
  },
  { collection: "ShareholderDetails" }
);
shareholderDetailSchema.index({ companyId: 1, shareholderId: 1, year: 1 }, { unique: true });

module.exports = mongoose.models.ShareholderDetail || mongoose.model("ShareholderDetail", shareholderDetailSchema);
