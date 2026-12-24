// Business/controllers/userservice.controller.js — port of analyticsgen4v5/BusinessControllers/UserService.controller.cs
// (UserServiceController).
const UserService = require("../models/userservice.model");
const User = require("../../models/user");
const ServiceCatalog = require("../models/servicecatalog.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await UserService.find().sort({ userId: 1, serviceId: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByUserId = async (req, res) => {
  try {
    const rows = await UserService.find({ userId: req.params.userId }).sort({ serviceId: 1 });
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await UserService.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { userId, serviceId } = req.body || {};
    const userExists = await User.exists({ _id: userId });
    if (!userExists) return res.status(400).json({ error: `User ${userId} doesn't exist.` });
    const serviceExists = await ServiceCatalog.exists({ _id: serviceId });
    if (!serviceExists) return res.status(400).json({ error: `ServiceCatalog entry ${serviceId} doesn't exist.` });

    const row = await UserService.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const existing = await UserService.findById(req.params.id);
    if (!existing) return res.status(404).end();

    if (Object.prototype.hasOwnProperty.call(req.body, "userId")) {
      const userExists = await User.exists({ _id: req.body.userId });
      if (!userExists) return res.status(400).json({ error: `User ${req.body.userId} doesn't exist.` });
      existing.userId = req.body.userId;
    }
    if (Object.prototype.hasOwnProperty.call(req.body, "serviceId")) {
      const serviceExists = await ServiceCatalog.exists({ _id: req.body.serviceId });
      if (!serviceExists) return res.status(400).json({ error: `ServiceCatalog entry ${req.body.serviceId} doesn't exist.` });
      existing.serviceId = req.body.serviceId;
    }
    for (const field of ["serviceStart", "serviceEnd", "status"]) {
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
    const row = await UserService.findByIdAndDelete(req.params.id);
    if (!row) return res.status(404).end();
    res.json({ success: true, id: row._id, message: "UserService deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
