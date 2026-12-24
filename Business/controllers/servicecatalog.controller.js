// Business/controllers/servicecatalog.controller.js — port of analyticsgen4v5/BusinessControllers/ServiceCatalog.controller.cs
// (ServiceCatalogController).
const ServiceCatalog = require("../models/servicecatalog.model");
const UserService = require("../models/userservice.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await ServiceCatalog.find().sort({ category: 1, serviceName: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await ServiceCatalog.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { serviceCode, serviceName } = req.body || {};
    if (!serviceCode || !serviceName) return res.status(400).json({ error: "serviceCode and serviceName are required." });
    const row = await ServiceCatalog.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const PATCHABLE_FIELDS = ["serviceCode", "serviceName", "category", "rate", "billingCycle", "isPremium", "isActive"];

exports.update = async (req, res) => {
  try {
    const existing = await ServiceCatalog.findById(req.params.id);
    if (!existing) return res.status(404).end();
    for (const field of PATCHABLE_FIELDS) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) existing[field] = req.body[field];
    }
    await existing.save();
    res.json(existing);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const existing = await ServiceCatalog.findById(req.params.id);
    if (!existing) return res.status(404).end();

    const inUse = await UserService.exists({ serviceId: existing._id });
    if (inUse) {
      return res.status(400).json({
        error: "This service is assigned to one or more users - remove those UserServices rows first, or set isActive = false instead of deleting it."
      });
    }

    await existing.deleteOne();
    res.json({ success: true, id: existing._id, message: "ServiceCatalog entry deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
