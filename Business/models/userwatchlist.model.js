// Business/models/userwatchlist.model.js — port of analyticsgen4v5/BusinessModels/UserWatchlist.model.cs (Enterprise.Models.UserWatchlist).
// createdAt is a string (ISO-8601 "o" format in C#), not a Date, matching the source exactly.
const mongoose = require("mongoose");

const userWatchlistSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, trim: true, default: "" },
    ticker: { type: String, required: true, trim: true, default: "" },
    companyName: { type: String, trim: true, default: null },
    exchange: { type: String, trim: true, default: null },
    createdAt: { type: String, required: true, default: () => new Date().toISOString() }
  },
  { collection: "UserWatchlists" }
);
userWatchlistSchema.index({ userId: 1, ticker: 1 }, { unique: true });

module.exports = mongoose.models.UserWatchlist || mongoose.model("UserWatchlist", userWatchlistSchema);
