// EIS/models/voicecommand.model.js — port of analyticsgen4v5/Models/Voicecommand.cs (Enterprise.Models.Voicecommand).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const voicecommandSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    commandtype: { type: String, trim: true, default: null },
    voicebloburl: { type: String, trim: true, default: null },
    actiontime: { type: Date, default: null },
    actiontype: { type: Number, default: null },
    status: { type: String, trim: true, default: null },
    useridstring: { type: String, trim: true, default: null },
    userid: { type: Number, default: null },
    displayname: { type: String, trim: true, default: null }
  },
  { collection: "Voicecommands" }
);
voicecommandSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Voicecommand || mongoose.model("Voicecommand", voicecommandSchema);
