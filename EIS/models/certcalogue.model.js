// EIS/models/certcalogue.model.js — port of analyticsgen4v5/Models/Certcalogue.cs (Enterprise.Models.Certcalogue).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const certcalogueSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    description: { type: String, trim: true, default: null },
    certtype: { type: Number, default: null },
    vendor: { type: String, trim: true, default: null },
    version: { type: String, trim: true, default: null },
    endoflife: { type: Number, default: null },
    enddate: { type: String, trim: true, default: null },
    trainingid: { type: Number, default: null },
    precursortraining1: { type: String, trim: true, default: null },
    precursortraining2: { type: String, trim: true, default: null },
    sku: { type: String, trim: true, default: null },
    certlistcost: { type: Number, default: null },
    certlistdiscountstd: { type: Number, default: null },
    certlistdiscountvprate: { type: Number, default: null },
    certlevel: { type: String, trim: true, default: null }
  },
  { collection: "Certcalogues" }
);
certcalogueSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Certcalogue || mongoose.model("Certcalogue", certcalogueSchema);
