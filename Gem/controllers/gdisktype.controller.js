// Gem/controllers/gdisktype.controller.js — port of analyticsgen4v5/GemControllers/Disktype.cs (GdisktypeEndpoints).
const Gdisktype = require("../models/gdisktype.model");
const { logApiWithToken } = require("../../services/ApiLogger");

exports.getAll = async (req, res) => {
  try {
    logApiWithToken(req.params.token, req.params.apiusername, "Gdisktype", "GET /", "GET", 1, "N/A", "Success");
    res.json(await Gdisktype.find());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    logApiWithToken(req.params.token, req.params.apiusername, "Gdisktype", "GET /:id", "GET", 1, "N/A", "Success");
    res.json(await Gdisktype.find({ id: Number(req.params.id) }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Gdisktype.create(req.body);
    logApiWithToken(req.params.token, req.params.apiusername, "Gdisktype", "POST /", "POST", 1, "N/A", "Success");
    res.status(201).json("Created ID:" + row.id);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 note: only the fields the C# source's PUT handler actually assigns are updated here - matching
// that behaviour exactly (most of these generated controllers only touch one or two fields on update).
exports.update = async (req, res) => {
  try {
    const row = await Gdisktype.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).json("No record found for ID:" + req.params.id);

    const input = req.body || {};
    row.description = input.description;

    await row.save();
    logApiWithToken(req.params.token, req.params.apiusername, "Gdisktype", "PUT /:id", "PUT", 1, "N/A", "Success");
    res.status(202).json("Updated ID:" + row.id);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Gdisktype.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).json("No record found for ID:" + req.params.id);
    logApiWithToken(req.params.token, req.params.apiusername, "Gdisktype", "DELETE /:id", "DELETE", 1, "N/A", "Success");
    res.json("Deleted ID:" + req.params.id);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
