// Business/controllers/companyregistrationevent.controller.js — port of analyticsgen4v5/BusinessControllers/CompanyRegistration.controller.cs's CompanyRegistrationEventController.
const CompanyRegistrationEvent = require("../models/companyregistrationevent.model");
const CompanyRegistration = require("../models/companyregistration.model");
const { recomputeTotal } = require("./companyregistration.controller");

exports.getAll = async (req, res) => {
  try {
    res.json(await CompanyRegistrationEvent.find().sort({ eventDate: -1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByRegistration = async (req, res) => {
  try {
    const rows = await CompanyRegistrationEvent.find({ companyRegistrationId: req.params.companyRegistrationId }).sort({ eventDate: -1 });
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await CompanyRegistrationEvent.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { eventName, totalSharesAuthorized, companyRegistrationId } = req.body || {};
    if (!eventName) return res.status(400).json({ error: "eventName is required." });
    if (totalSharesAuthorized != null && totalSharesAuthorized < 0) {
      return res.status(400).json({ error: "totalSharesAuthorized can't be negative." });
    }

    const regExists = await CompanyRegistration.exists({ _id: companyRegistrationId });
    if (!regExists) return res.status(400).json({ error: `No CompanyRegistration with id ${companyRegistrationId}.` });

    const row = await CompanyRegistrationEvent.create({ ...req.body, eventDate: req.body.eventDate || new Date() });
    await recomputeTotal(companyRegistrationId);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const PATCHABLE_FIELDS = ["eventDate", "eventName", "totalSharesAuthorized", "notes"];

exports.update = async (req, res) => {
  try {
    const existing = await CompanyRegistrationEvent.findById(req.params.id);
    if (!existing) return res.status(404).end();
    for (const field of PATCHABLE_FIELDS) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) existing[field] = req.body[field];
    }
    await existing.save();
    await recomputeTotal(existing.companyRegistrationId);
    res.json(existing);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await CompanyRegistrationEvent.findByIdAndDelete(req.params.id);
    if (!row) return res.status(404).end();
    await recomputeTotal(row.companyRegistrationId);
    res.json({ success: true, id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
