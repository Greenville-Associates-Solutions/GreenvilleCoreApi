// Audit/controllers/auditazurenetworking.controller.js — port of analyticsgen4v5/Audit/AuditDumpAzureNetworkConfig.cs
// (AuditAzureNetworkingController). The business logic itself lives in services/AzureNetworkAudit.js; see that
// file's header for the real difference from the C# source (this app needs its own AZURE_SQL_AUDIT_CONNECTION_STRING,
// since unlike the C# app it has no SQL Server connection of its own). Only the path-segment credential form is
// implemented - the C# source's legacy query-string form ("/dump?apiusername=...") is dropped, matching the
// same normalization already applied to auditendpointgrowth's port.
const AuditBlob = require("../../models/AuditBlob");
const { BLOB_TYPE, runAndStore, blobResult } = require("../../services/AzureNetworkAudit");

exports.dump = async (req, res) => {
  try {
    const blob = await runAndStore();
    res.json(blobResult(blob));
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

exports.latest = async (req, res) => {
  try {
    const blob = await AuditBlob.findOne({ blobType: BLOB_TYPE }).sort({ _id: -1 });
    if (!blob) {
      return res.status(404).json({ message: "No Azure network audit stored yet: run POST /audit/azurenetworking/dump first." });
    }
    res.json(blobResult(blob));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.history = async (req, res) => {
  try {
    const runs = await AuditBlob.find({ blobType: BLOB_TYPE })
      .sort({ _id: -1 })
      .limit(50)
      .select("_id createdDate fileName blobSize auditType");
    res.json(runs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.run = async (req, res) => {
  try {
    const blob = await AuditBlob.findOne({ _id: req.params.id, blobType: BLOB_TYPE });
    if (!blob) return res.status(404).end();
    res.json(blobResult(blob));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
