// Audit/controllers/inventorypollinghistory.controller.js — port of analyticsgen4v5/Audit/inventorypollinghistory.controller.cs
// (InventoryPollingHistoryController).
const net = require("net");
const InventoryPollingHistory = require("../models/inventorypollinghistory.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await InventoryPollingHistory.find().sort({ pollDate: -1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByType = async (req, res) => {
  try {
    const rows = await InventoryPollingHistory.find({ inventoryType: req.params.inventoryType }).sort({ pollDate: -1 });
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByItem = async (req, res) => {
  try {
    const rows = await InventoryPollingHistory.find({ inventoryId: req.params.inventoryId }).sort({ pollDate: -1 });
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// One row per InventoryId (its most recent poll), for a "current status" view.
exports.getLatest = async (req, res) => {
  try {
    const rows = await InventoryPollingHistory.aggregate([
      { $match: { inventoryType: req.params.inventoryType } },
      { $sort: { pollDate: -1 } },
      { $group: { _id: "$inventoryId", doc: { $first: "$$ROOT" } } },
      { $replaceRoot: { newRoot: "$doc" } },
      { $sort: { targetName: 1, inventoryId: 1 } }
    ]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Opens a TCP connection to host:port, times it, classifies Up/Degraded/Down, and saves the result - carrying
// forward the previous poll's value/date for this inventoryId so the row can show a trend without a self-join.
exports.probe = async (req, res) => {
  try {
    const { inventoryType, inventoryId, targetName, host } = req.body || {};
    if (!inventoryType || !inventoryId || !host) {
      return res.status(400).json({ error: "inventoryType, inventoryId and host are required." });
    }
    const port = req.body.port > 0 ? req.body.port : 443;
    const timeoutMs = req.body.timeoutMs > 0 ? req.body.timeoutMs : 3000;
    const degradedMs = req.body.degradedMs > 0 ? req.body.degradedMs : 500;

    const { latencyMs, status, errorMessage } = await probeTcp(host, port, timeoutMs, degradedMs);

    const previous = await InventoryPollingHistory.findOne({ inventoryId }).sort({ pollDate: -1 });

    const row = await InventoryPollingHistory.create({
      inventoryType,
      inventoryId,
      targetName,
      host,
      port,
      lastPoll: latencyMs,
      previousPoll: previous ? previous.lastPoll : undefined,
      pollDate: new Date(),
      previousPollDate: previous ? previous.pollDate : undefined,
      status,
      errorMessage
    });

    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

function probeTcp(host, port, timeoutMs, degradedMs) {
  return new Promise((resolve) => {
    const start = Date.now();
    const socket = new net.Socket();
    let settled = false;

    const finish = (status, errorMessage) => {
      if (settled) return;
      settled = true;
      socket.destroy();
      const latencyMs = status === "Down" ? null : Date.now() - start;
      resolve({ latencyMs, status, errorMessage: errorMessage || null });
    };

    socket.setTimeout(timeoutMs);
    socket.once("connect", () => {
      const elapsed = Date.now() - start;
      finish(elapsed > degradedMs ? "Degraded" : "Up");
    });
    socket.once("timeout", () => finish("Down", `No answer from ${host}:${port} within ${timeoutMs} ms.`));
    socket.once("error", (err) => finish("Down", err.message));
    socket.connect(port, host);
  });
}

exports.remove = async (req, res) => {
  try {
    const item = await InventoryPollingHistory.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).end();
    res.json({ success: true, id: item._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
