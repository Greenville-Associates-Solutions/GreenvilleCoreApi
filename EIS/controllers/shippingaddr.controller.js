// EIS/controllers/shippingaddr.controller.js — port of analyticsgen4v5/EISControllers/Shippingaddr.controller.cs (ShippingaddrController).
const Shippingaddr = require("../models/shippingaddr.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await Shippingaddr.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Shippingaddr.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Shippingaddr.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await Shippingaddr.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "line1")) row.line1 = input.line1;
    if (Object.prototype.hasOwnProperty.call(input, "line2")) row.line2 = input.line2;
    if (Object.prototype.hasOwnProperty.call(input, "city")) row.city = input.city;
    if (Object.prototype.hasOwnProperty.call(input, "state")) row.state = input.state;
    if (Object.prototype.hasOwnProperty.call(input, "postalCode")) row.postalCode = input.postalCode;
    if (Object.prototype.hasOwnProperty.call(input, "country")) row.country = input.country;
    if (Object.prototype.hasOwnProperty.call(input, "createdAt")) row.createdAt = input.createdAt;
    if (Object.prototype.hasOwnProperty.call(input, "updatedAt")) row.updatedAt = input.updatedAt;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Shippingaddr.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
