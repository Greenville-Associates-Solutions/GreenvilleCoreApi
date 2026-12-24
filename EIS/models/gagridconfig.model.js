// EIS/models/gagridconfig.model.js — port of analyticsgen4v5/Models/Gagridconfig.cs (Enterprise.Models.Gagridconfig).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const gagridconfigSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    regionid: { type: Number, default: null },
    gridinstance: { type: String, trim: true, default: null },
    nodeid: { type: Number, default: null },
    nodename: { type: String, trim: true, default: null },
    sqllocaltype: { type: String, trim: true, default: null },
    nodedbms1: { type: String, trim: true, default: null },
    nodedbm1sid: { type: String, trim: true, default: null },
    node1ip: { type: String, trim: true, default: null },
    node1port: { type: String, trim: true, default: null },
    nodedbms2: { type: String, trim: true, default: null },
    nodedbm2sid: { type: String, trim: true, default: null },
    node2ip: { type: String, trim: true, default: null },
    node2port: { type: String, trim: true, default: null },
    nodedbms3: { type: String, trim: true, default: null },
    nodedbm3sid: { type: String, trim: true, default: null },
    node3ip: { type: String, trim: true, default: null },
    node3port: { type: String, trim: true, default: null }
  },
  { collection: "Gagridconfigs" }
);
gagridconfigSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gagridconfig || mongoose.model("Gagridconfig", gagridconfigSchema);
