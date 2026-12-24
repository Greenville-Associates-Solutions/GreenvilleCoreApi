// EIS/models/emppayrolltaxcategory.model.js — port of analyticsgen4v5/BusinessModels/Emppayrolltaxcategory.cs (Enterprise.Models.Emppayrolltaxcategory).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const emppayrolltaxcategorySchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    employeeid: { type: String, trim: true, default: null },
    taxcatID: { type: Number, default: null },
    stateCode: { type: String, trim: true, default: null },
    stateName: { type: String, trim: true, default: null },
    taxType: { type: String, trim: true, default: null },
    filingStatus: { type: String, trim: true, default: null },
    startDate: { type: Date, default: null },
    endDate: { type: Date, default: null },
    primaryExemptions: { type: Number, default: null },
    additionalExemptions: { type: Number, default: null },
    additionalAmount: { type: Number, default: null },
    percentOfGross: { type: Number, default: null },
    isActive: { type: Boolean, default: null }
  },
  { collection: "Emppayrolltaxcategories" }
);
emppayrolltaxcategorySchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Emppayrolltaxcategory || mongoose.model("Emppayrolltaxcategory", emppayrolltaxcategorySchema);
