// services/AzureBlobUpload.js
// Shared helper for the "archive one file to an Azure Blob Storage container, return its URL" pattern used by
// BankDeposit, BankDepositCheck, BankStatement, AccountsPayable and Invoice's C# controllers (each had its own
// copy-pasted BlobServiceClient/ContentType/CreateIfNotExists block - this is one Node equivalent they all share).
//
// Connection string: AZURE_BLOB_STORAGE_CONNECTION_STRING (env var) - the C# side read it from
// IConfiguration.GetConnectionString("AzureBlobStorage"); this app has no existing Azure Blob connection of its
// own, so this is a new, required env var for any of these upload endpoints to actually work.
const { BlobServiceClient } = require("@azure/storage-blob");
const crypto = require("crypto");

// Uploads one multer file ({ originalname, mimetype, buffer }) to `containerName` (created if missing) and
// returns its public blob URL. `blobName` lets a caller control the path (e.g. "{customerKey}/{id}.pdf");
// defaults to a random-prefixed version of the original file name.
async function uploadToContainer(containerName, file, blobName) {
  const connectionString = process.env.AZURE_BLOB_STORAGE_CONNECTION_STRING;
  if (!connectionString) {
    const err = new Error("Azure Blob Storage is not configured.");
    err.statusCode = 500;
    throw err;
  }

  const blobServiceClient = BlobServiceClient.fromConnectionString(connectionString);
  const containerClient = blobServiceClient.getContainerClient(containerName);
  await containerClient.createIfNotExists();

  const name = blobName || `${crypto.randomUUID().replace(/-/g, "")}-${file.originalname}`;
  const blockBlobClient = containerClient.getBlockBlobClient(name);

  // contentType must be set explicitly - otherwise it defaults to application/octet-stream, which makes the
  // browser download the file instead of rendering it inline (the PDF viewers these pages already have).
  const contentType = file.mimetype || "application/pdf";
  await blockBlobClient.uploadData(file.buffer, { blobHTTPHeaders: { blobContentType: contentType } });

  return blockBlobClient.url;
}

async function deleteFromContainer(containerName, blobName) {
  const connectionString = process.env.AZURE_BLOB_STORAGE_CONNECTION_STRING;
  if (!connectionString) return;
  const blobServiceClient = BlobServiceClient.fromConnectionString(connectionString);
  const containerClient = blobServiceClient.getContainerClient(containerName);
  await containerClient.getBlockBlobClient(blobName).deleteIfExists();
}

async function downloadFromContainer(containerName, blobName) {
  const connectionString = process.env.AZURE_BLOB_STORAGE_CONNECTION_STRING;
  if (!connectionString) {
    const err = new Error("Azure Blob Storage is not configured.");
    err.statusCode = 500;
    throw err;
  }
  const blobServiceClient = BlobServiceClient.fromConnectionString(connectionString);
  const containerClient = blobServiceClient.getContainerClient(containerName);
  const blockBlobClient = containerClient.getBlockBlobClient(blobName);
  if (!(await blockBlobClient.exists())) return null;
  return blockBlobClient.downloadToBuffer();
}

module.exports = { uploadToContainer, deleteFromContainer, downloadFromContainer };
