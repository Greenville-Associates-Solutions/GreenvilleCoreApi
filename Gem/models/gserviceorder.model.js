// Gem/models/gserviceorder.model.js — port of analyticsgen4v5/GemModels/Gserviceorder.cs (GEMAPI.Models.Gserviceorder).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const gserviceorderSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    regiondescription: { type: String, trim: true, default: null },
    regionid: { type: Number, default: null },
    ordertype: { type: Number, default: null },
    custid: { type: String, trim: true, default: null },
    orderdescription: { type: String, trim: true, default: null },
    totalitems: { type: Number, default: null },
    orderdate: { type: Date, default: null },
    orderstatus: { type: String, trim: true, default: null },
    provisionerid: { type: Number, default: null },
    provisionerfullname: { type: String, trim: true, default: null },
    closedorderdate: { type: Date, default: null }
  },
  { collection: "Gserviceorders" }
);
gserviceorderSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Gserviceorder || mongoose.model("Gserviceorder", gserviceorderSchema);
