// Gem/models/ggrid.model.js — port of analyticsgen4v5/GemModels/Ggrid.cs (GEMAPI.Models.Ggrid).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const ggridSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    geometry: { type: String, trim: true, default: null },
    gridsite1: { type: Number, default: null },
    gridnode1id: { type: Number, default: null },
    gridsite2: { type: Number, default: null },
    gridnode2id: { type: Number, default: null },
    gridsite3: { type: Number, default: null },
    gridnode3id: { type: Number, default: null },
    gridsite4: { type: Number, default: null },
    gridnode4id: { type: Number, default: null },
    gridsite5: { type: Number, default: null },
    gridnode5id: { type: Number, default: null },
    gridsite6: { type: Number, default: null },
    gridnode6id: { type: Number, default: null },
    drsite1: { type: Number, default: null },
    drnode1id: { type: Number, default: null },
    drsite2: { type: Number, default: null },
    drnode2id: { type: Number, default: null },
    rootid1: { type: Number, default: null },
    rootid2: { type: Number, default: null },
    vendor: { type: String, trim: true, default: null },
    vendorid: { type: String, trim: true, default: null },
    vendorgridname: { type: String, trim: true, default: null }
  },
  { collection: "Ggrids" }
);
ggridSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Ggrid || mongoose.model("Ggrid", ggridSchema);
