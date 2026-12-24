// Business/controllers/glsummary.controller.js — port of analyticsgen4v5/BusinessControllers/GLSummary.controller.cs (GLSummaryController).
const GLSummary = require("../models/glsummary.model");

const MONTHS_OF = {
  q1: ["jan", "feb", "mar"],
  q2: ["apr", "may", "jun"],
  q3: ["jul", "aug", "sep"],
  q4: ["oct", "nov", "dec"]
};

function unlockDateOf(year, period) {
  if (period === "q1") return new Date(Date.UTC(year, 3, 15));
  if (period === "q2") return new Date(Date.UTC(year, 6, 15));
  if (period === "q3") return new Date(Date.UTC(year, 9, 15));
  if (period === "q4" || period === "annual") return new Date(Date.UTC(year + 1, 0, 15));
  return new Date(8640000000000000);
}

function monthLocked(existing, monthKey) {
  if (["jan", "feb", "mar"].includes(monthKey)) return existing.q1 != null;
  if (["apr", "may", "jun"].includes(monthKey)) return existing.q2 != null;
  if (["jul", "aug", "sep"].includes(monthKey)) return existing.q3 != null;
  if (["oct", "nov", "dec"].includes(monthKey)) return existing.q4 != null;
  return false;
}

exports.getAll = async (req, res) => {
  try {
    res.json(await GLSummary.find().sort({ year: -1, accountId: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await GLSummary.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { year, accountId, subAccountId, companyId } = req.body || {};
    if (!year || year < 1900 || !accountId) return res.status(400).json({ error: "year and accountId are required." });
    if (!companyId) return res.status(400).json({ error: "companyId is required: pick a company." });

    const dup = await GLSummary.findOne({ year, accountId, subAccountId: subAccountId || null });
    if (dup) return res.status(400).json({ error: "A GL summary row for this year, account and sub-account already exists." });

    const row = await GLSummary.create({ ...req.body, q1: null, q2: null, q3: null, q4: null, annual: null });
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const existing = await GLSummary.findById(req.params.id);
    if (!existing) return res.status(404).end();
    const body = req.body || {};

    const year = Object.prototype.hasOwnProperty.call(body, "year") ? body.year : existing.year;
    const accountId = Object.prototype.hasOwnProperty.call(body, "accountId") ? body.accountId : existing.accountId;
    const subAccountId = Object.prototype.hasOwnProperty.call(body, "subAccountId") ? body.subAccountId : existing.subAccountId;
    if (["year", "accountId", "subAccountId"].some((f) => Object.prototype.hasOwnProperty.call(body, f))) {
      const dup = await GLSummary.findOne({ _id: { $ne: existing._id }, year, accountId, subAccountId: subAccountId || null });
      if (dup) return res.status(400).json({ error: "A GL summary row for this year, account and sub-account already exists." });
    }

    for (const field of ["year", "accountId", "subAccountId", "companyId", "companyName"]) {
      if (Object.prototype.hasOwnProperty.call(body, field)) existing[field] = body[field];
    }

    for (const key of ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"]) {
      if (!Object.prototype.hasOwnProperty.call(body, key)) continue;
      if (monthLocked(existing, key)) return res.status(400).json({ error: `${key} is locked: its quarter is already closed.` });
      existing[key] = body[key];
    }

    await existing.save();
    res.json(existing);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await GLSummary.findByIdAndDelete(req.params.id);
    if (!row) return res.status(404).end();
    res.json({ success: true, id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CLOSE: sums a quarter's 3 months (or the year's 4 quarters for "annual") into its rollup, gated by a
// mandatory 15-day wait after the period ends.
exports.close = async (req, res) => {
  try {
    const p = (req.params.period || "").trim().toLowerCase();
    if (!["q1", "q2", "q3", "q4", "annual"].includes(p)) {
      return res.status(400).json({ error: "period must be q1, q2, q3, q4 or annual." });
    }

    const row = await GLSummary.findById(req.params.id);
    if (!row) return res.status(404).end();

    const unlockDate = unlockDateOf(row.year, p);
    if (new Date() < unlockDate) {
      return res.status(400).json({
        error: `${p.toUpperCase()} can't be closed until ${unlockDate.toDateString()} (a mandatory 15 days after the period ends).`
      });
    }

    if (p === "annual") {
      if (row.q1 == null || row.q2 == null || row.q3 == null || row.q4 == null) {
        return res.status(400).json({ error: "Q1, Q2, Q3 and Q4 must all be closed before the year can be closed." });
      }
      row.annual = row.q1 + row.q2 + row.q3 + row.q4;
    } else {
      const [a, b, c] = MONTHS_OF[p];
      const [va, vb, vc] = [row[a], row[b], row[c]];
      if (va == null || vb == null || vc == null) {
        return res.status(400).json({ error: `${a}, ${b} and ${c} must all be entered before ${p.toUpperCase()} can be closed.` });
      }
      row[p] = va + vb + vc;
    }

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
