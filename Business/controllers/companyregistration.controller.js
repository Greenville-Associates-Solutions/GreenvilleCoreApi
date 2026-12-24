// Business/controllers/companyregistration.controller.js — port of analyticsgen4v5/BusinessControllers/CompanyRegistration.controller.cs's CompanyRegistrationController.
const CompanyRegistration = require("../models/companyregistration.model");
const CompanyRegistrationEvent = require("../models/companyregistrationevent.model");

// Shared with companyregistrationevent.controller.js: recomputes a registration's totalSharesAuthorized from
// its own events after one is added, changed or removed. No events left -> 0.
async function recomputeTotal(companyRegistrationId) {
  const reg = await CompanyRegistration.findById(companyRegistrationId);
  if (!reg) return;

  const latest = await CompanyRegistrationEvent.findOne({ companyRegistrationId }).sort({ eventDate: -1, _id: -1 });
  reg.totalSharesAuthorized = latest ? latest.totalSharesAuthorized : 0;
  await reg.save();
}

exports.recomputeTotal = recomputeTotal;

exports.getAll = async (req, res) => {
  try {
    res.json(await CompanyRegistration.find().sort({ companyName: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await CompanyRegistration.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { companyId } = req.body || {};
    if (!companyId) return res.status(400).json({ error: "companyId is required: pick a company." });

    const dup = await CompanyRegistration.findOne({ companyId });
    if (dup) return res.status(400).json({ error: `Company ${companyId} already has a registration record.` });

    const row = await CompanyRegistration.create({ ...req.body, totalSharesAuthorized: 0 });
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const PATCHABLE_FIELDS = ["companyId", "companyName", "addressId", "hqAddressLine1", "hqAddressLine2", "hqCity", "hqState", "hqZip", "notes"];

exports.update = async (req, res) => {
  try {
    const existing = await CompanyRegistration.findById(req.params.id);
    if (!existing) return res.status(404).end();
    for (const field of PATCHABLE_FIELDS) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) existing[field] = req.body[field];
    }
    // totalSharesAuthorized is never accepted here - only recomputeTotal() sets it
    await existing.save();
    res.json(existing);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await CompanyRegistration.findById(req.params.id);
    if (!row) return res.status(404).end();

    const hasEvents = await CompanyRegistrationEvent.exists({ companyRegistrationId: row._id });
    if (hasEvents) return res.status(400).json({ error: "This registration has events; remove them first." });

    await row.deleteOne();
    res.json({ success: true, id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
