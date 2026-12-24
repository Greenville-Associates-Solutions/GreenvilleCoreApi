// Gem/controllers/gdbmsrelease.controller.js — port of analyticsgen4v5/GemControllers/Dbmsrelease.cs (GdbmsreleaseEndpoints).
const Gdbmsrelease = require("../models/gdbmsrelease.model");
const { logApiWithToken } = require("../../services/ApiLogger");

exports.getAll = async (req, res) => {
  try {
    logApiWithToken(req.params.token, req.params.apiusername, "Gdbmsrelease", "GET /", "GET", 1, "N/A", "Success");
    res.json(await Gdbmsrelease.find());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    logApiWithToken(req.params.token, req.params.apiusername, "Gdbmsrelease", "GET /:id", "GET", 1, "N/A", "Success");
    res.json(await Gdbmsrelease.find({ id: Number(req.params.id) }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Gdbmsrelease.create(req.body);
    logApiWithToken(req.params.token, req.params.apiusername, "Gdbmsrelease", "POST /", "POST", 1, "N/A", "Success");
    res.status(201).json("Created ID:" + row.id);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 note: only the fields the C# source's PUT handler actually assigns are updated here - matching
// that behaviour exactly (most of these generated controllers only touch one or two fields on update).
exports.update = async (req, res) => {
  try {
    const row = await Gdbmsrelease.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).json("No record found for ID:" + req.params.id);

    const input = req.body || {};
    row.vendorname = input.vendorname;
    row.vendorid = input.vendorid;
    row.releasedescription = input.releasedescription;
    row.releaseversion = input.releaseversion;
    row.releasesystemrequirements = input.releasesystemrequirements;

    await row.save();
    logApiWithToken(req.params.token, req.params.apiusername, "Gdbmsrelease", "PUT /:id", "PUT", 1, "N/A", "Success");
    res.status(202).json("Updated ID:" + row.id);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Gdbmsrelease.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).json("No record found for ID:" + req.params.id);
    logApiWithToken(req.params.token, req.params.apiusername, "Gdbmsrelease", "DELETE /:id", "DELETE", 1, "N/A", "Success");
    res.json("Deleted ID:" + req.params.id);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
