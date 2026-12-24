// EIS/models/imagequery.model.js — port of analyticsgen4v5/Models/ImageQuery.cs (Enterprise.Models.ImageQuery).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const imagequerySchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    prompt: { type: String, trim: true, default: null },
    imageUrl: { type: String, trim: true, default: null },
    timestamp: { type: Date, default: null }
  },
  { collection: "ImageQueries" }
);
imagequerySchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.ImageQuery || mongoose.model("ImageQuery", imagequerySchema);
