// middleware/upload.js
// Shared multer instance for the handful of Business/ routes that accept a single PDF upload (bills,
// statements, deposit slips, checks). Memory storage - files are small (single PDFs) and go straight to Azure
// Blob Storage (services/AzureBlobUpload.js), never written to local disk.
const multer = require("multer");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 25 * 1024 * 1024 } // 25MB, generous for a single scanned PDF
});

module.exports = { single: upload.single("file") };
