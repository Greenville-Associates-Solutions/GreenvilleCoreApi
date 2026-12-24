// Audit/controllers/auditwebsite.controller.js — port of analyticsgen4v5/Audit/auditwebsite.controller.cs
// (WebsiteController). Soft delete: DELETE sets SoftDeleteDate; GET / leaves those rows out unless
// ?includeDeleted=true, matching the C# source.
const Website = require("../models/auditwebsite.model");

const PATCHABLE_FIELDS = [
  "webServerId", "websiteName", "applicationName", "primaryUrl", "secondaryUrl", "azureUrl", "description",
  "environment", "version", "owner", "supportTeam", "applicationPool", "physicalPath", "deploymentType",
  "active", "publicFacing", "requiresAuthentication", "notes"
];

exports.getAll = async (req, res) => {
  try {
    const includeDeleted = req.query.includeDeleted === "true";
    const filter = includeDeleted ? {} : { SoftDeleteDate: null };
    res.json(await Website.find(filter));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const item = await Website.findById(req.params.id);
    if (!item) return res.status(404).end();
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const item = new Website(req.body);
    item.publicId = require("crypto").randomUUID();
    await item.save();
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const item = await Website.findById(req.params.id);
    if (!item) return res.status(404).end();
    for (const field of PATCHABLE_FIELDS) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) item[field] = req.body[field];
    }
    await item.save();
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const item = await Website.findById(req.params.id);
    if (!item) return res.status(404).end();
    if (!item.SoftDeleteDate) item.SoftDeleteDate = new Date();
    await item.save();
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
