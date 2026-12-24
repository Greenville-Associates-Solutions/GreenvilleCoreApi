// EIS/models/role.model.js — port of analyticsgen4v5/Models/Role.cs (Enterprise.Models.Role).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const roleSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    roleid: { type: String, trim: true, default: null },
    roledescription: { type: String, trim: true, default: null }
  },
  { collection: "Roles" }
);
roleSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Role || mongoose.model("Role", roleSchema);
