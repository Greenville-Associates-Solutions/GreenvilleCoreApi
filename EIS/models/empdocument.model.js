// EIS/models/empdocument.model.js — port of analyticsgen4v5/Models/Empdocument.cs (Enterprise.Models.Empdocument).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const empdocumentSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    documentid: { type: String, trim: true, default: null },
    employeeID: { type: String, trim: true, default: null },
    bu: { type: String, trim: true, default: null },
    instanceid: { type: String, trim: true, default: null },
    documentType: { type: String, trim: true, default: null },
    documentCategory: { type: String, trim: true, default: null },
    documentName: { type: String, trim: true, default: null },
    documentVersion: { type: String, trim: true, default: null },
    documentDate: { type: Date, default: null },
    notes: { type: String, trim: true, default: null },
    actionCode: { type: String, trim: true, default: null },
    documenturl: { type: String, trim: true, default: null },
    documenturl2: { type: String, trim: true, default: null }
  },
  { collection: "Empdocuments" }
);
empdocumentSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Empdocument || mongoose.model("Empdocument", empdocumentSchema);
