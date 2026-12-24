// Gem/controllers/ginventory.controller.js — port of analyticsgen4v5/GemControllers/Inventory.cs (GinventoryEndpoints).
const Ginventory = require("../models/ginventory.model");
const { logApiWithToken } = require("../../services/ApiLogger");

exports.getAll = async (req, res) => {
  try {
    logApiWithToken(req.params.token, req.params.apiusername, "Ginventory", "GET /", "GET", 1, "N/A", "Success");
    res.json(await Ginventory.find());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    logApiWithToken(req.params.token, req.params.apiusername, "Ginventory", "GET /:id", "GET", 1, "N/A", "Success");
    res.json(await Ginventory.find({ id: Number(req.params.id) }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await Ginventory.create(req.body);
    logApiWithToken(req.params.token, req.params.apiusername, "Ginventory", "POST /", "POST", 1, "N/A", "Success");
    res.status(201).json("Created ID:" + row.id);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 note: only the fields the C# source's PUT handler actually assigns are updated here - matching
// that behaviour exactly (most of these generated controllers only touch one or two fields on update).
exports.update = async (req, res) => {
  try {
    const row = await Ginventory.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).json("No record found for ID:" + req.params.id);

    const input = req.body || {};
    row.inventoryid = input.inventoryid;
    row.inventorytype = input.inventorytype;
    row.description = input.description;
    row.serialnumber = input.serialnumber;
    row.region = input.region;
    row.auditorId = input.auditorId;
    row.instanceid = input.instanceid;
    row.custid = input.custid;
    row.siteid = input.siteid;
    row.qtyonhand = input.qtyonhand;
    row.qtyonorder = input.qtyonorder;
    row.qtybackordered = input.qtybackordered;
    row.oracleinvid = input.oracleinvid;
    row.dynamicsinvid = input.dynamicsinvid;
    row.ncrinvid = input.ncrinvid;
    row.mgdContractid = input.mgdContractid;
    row.mgdVendor = input.mgdVendor;
    row.mgdActivestatus = input.mgdActivestatus;
    row.mgdBillingclass = input.mgdBillingclass;
    row.mgdStartdate = input.mgdStartdate;
    row.mgdEnddate = input.mgdEnddate;
    row.mgdWarningdate = input.mgdWarningdate;
    row.mgdNotifyEmail = input.mgdNotifyEmail;
    row.mgdNotifySms = input.mgdNotifySms;

    await row.save();
    logApiWithToken(req.params.token, req.params.apiusername, "Ginventory", "PUT /:id", "PUT", 1, "N/A", "Success");
    res.status(202).json("Updated ID:" + row.id);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await Ginventory.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).json("No record found for ID:" + req.params.id);
    logApiWithToken(req.params.token, req.params.apiusername, "Ginventory", "DELETE /:id", "DELETE", 1, "N/A", "Success");
    res.json("Deleted ID:" + req.params.id);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
