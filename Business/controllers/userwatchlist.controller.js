// Business/controllers/userwatchlist.controller.js — port of analyticsgen4v5/BusinessControllers/UserWatchlist.controller.cs (UserWatchlistEndpoints).
const UserWatchlist = require("../models/userwatchlist.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await UserWatchlist.find().sort({ _id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await UserWatchlist.findById(req.params.id);
    res.json(row ? [row] : []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByUser = async (req, res) => {
  try {
    res.json(await UserWatchlist.find({ userId: req.params.userId }).sort({ ticker: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const body = req.body || {};

    if (!body.userId || !String(body.userId).trim()) {
      return res.status(400).json({ error: "UserId is required." });
    }
    if (!body.ticker || !String(body.ticker).trim()) {
      return res.status(400).json({ error: "Ticker is required." });
    }

    const duplicate = await UserWatchlist.exists({ userId: body.userId, ticker: body.ticker });
    if (duplicate) {
      return res.status(409).json({ error: `${body.ticker} is already on ${body.userId}'s watchlist.` });
    }

    const row = await UserWatchlist.create({
      userId: body.userId,
      ticker: body.ticker,
      companyName: body.companyName ?? null,
      exchange: body.exchange ?? null,
      createdAt: new Date().toISOString()
    });

    res.json({ success: true, id: row._id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Replaces a user's entire watchlist with the given ticker list in one transaction-like operation.
exports.replaceBulk = async (req, res) => {
  try {
    const body = req.body || {};
    const userId = body.userId;
    if (!userId || !String(userId).trim()) {
      return res.status(400).json({ error: "userId is required." });
    }

    const tickersRaw = body.tickers;
    if (!Array.isArray(tickersRaw)) {
      return res.status(400).json({ error: "tickers (an array of ticker strings) is required." });
    }

    const seen = new Set();
    const tickers = [];
    for (const t of tickersRaw) {
      const s = (t ?? "").toString().trim();
      if (!s) continue;
      const key = s.toUpperCase();
      if (seen.has(key)) continue;
      seen.add(key);
      tickers.push(s);
    }

    const session = await UserWatchlist.startSession();
    try {
      await session.withTransaction(async () => {
        await UserWatchlist.deleteMany({ userId }, { session });
        const now = new Date().toISOString();
        if (tickers.length > 0) {
          await UserWatchlist.insertMany(
            tickers.map((ticker) => ({ userId, ticker, createdAt: now })),
            { session }
          );
        }
      });
    } finally {
      await session.endSession();
    }

    res.json({ success: true, userId, count: tickers.length });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const existing = await UserWatchlist.findById(req.params.id);
    if (!existing) return res.status(404).json({ error: `No UserWatchlist row with Id ${req.params.id}.` });

    const body = req.body || {};

    if (Object.prototype.hasOwnProperty.call(body, "ticker")) {
      if (!body.ticker || !String(body.ticker).trim()) {
        return res.status(400).json({ error: "Ticker can't be empty." });
      }

      const duplicate = await UserWatchlist.exists({
        userId: existing.userId,
        ticker: body.ticker,
        _id: { $ne: existing._id }
      });
      if (duplicate) {
        return res.status(409).json({ error: `${body.ticker} is already on ${existing.userId}'s watchlist.` });
      }

      existing.ticker = body.ticker;
    }

    if (Object.prototype.hasOwnProperty.call(body, "companyName")) existing.companyName = body.companyName;
    if (Object.prototype.hasOwnProperty.call(body, "exchange")) existing.exchange = body.exchange;

    await existing.save();

    res.json({ success: true, id: existing._id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await UserWatchlist.findByIdAndDelete(req.params.id);
    if (!row) return res.status(404).json({ error: `No UserWatchlist row with Id ${req.params.id}.` });
    res.json({ success: true, id: row._id, message: "UserWatchlist row deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
