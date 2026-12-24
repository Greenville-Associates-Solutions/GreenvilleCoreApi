// Gem/controllers/ginventorytype.controller.js — port of analyticsgen4v5/GemControllers/Inventorytype.cs (GinventorytypeEndpoints).
const Ginventorytype = require("../models/ginventorytype.model");
const { logApiWithToken } = require("../../services/ApiLogger");

exports.getAll = async (req, res) => {
  try {
    logApiWithToken(req.params.token, req.params.apiusername, "Ginventorytype", "GET /", "GET", 1, "N/A", "Success");
    res.json(await Ginventorytype.find());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    logApiWithToken(req.params.token, req.params.apiusername, "Ginventorytype", "GET /:id", "GET", 1, "N/A", "Success");
    res.json(await Ginventorytype.find({ id: Number(req.params.id) }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Ginventorytype.create(req.body);
    logApiWithToken(req.params.token, req.params.apiusername, "Ginventorytype", "POST /", "POST", 1, "N/A", "Success");
    res.status(201).json("Created ID:" + row.id);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 note: only the fields the C# source's PUT handler actually assigns are updated here - matching
// that behaviour exactly (most of these generated controllers only touch one or two fields on update).
exports.update = async (req, res) => {
  try {
    const row = await Ginventorytype.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).json("No record found for ID:" + req.params.id);

    const input = req.body || {};
    row.description = input.description;
    row.auditorId = input.auditorId;

    await row.save();
    logApiWithToken(req.params.token, req.params.apiusername, "Ginventorytype", "PUT /:id", "PUT", 1, "N/A", "Success");
    res.status(202).json("Updated ID:" + row.id);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Ginventorytype.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).json("No record found for ID:" + req.params.id);
    logApiWithToken(req.params.token, req.params.apiusername, "Ginventorytype", "DELETE /:id", "DELETE", 1, "N/A", "Success");
    res.json("Deleted ID:" + req.params.id);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
