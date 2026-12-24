// Business/controllers/invoice.controller.js — port of analyticsgen4v5/BusinessControllers/Invoice.controller.cs
// (InvoiceController). The browser (apiusage.html) already computes the line items; this just renders the PDF
// (services/InvoicePdf.js), uploads it to Azure Blob Storage, and records the row.
const Invoice = require("../models/invoice.model");
const ChartOfAccount = require("../models/chartofaccount.model");
const GLTransaction = require("../models/gltransaction.model");
const InvoicePdf = require("../../services/InvoicePdf");
const { uploadToContainer, deleteFromContainer, downloadFromContainer } = require("../../services/AzureBlobUpload");

const INVOICES_CONTAINER = "invoices";

// "API Usage Revenue" (AccountNumber 4040) - found by number first since that's the stable key; created on
// the fly if the seed hasn't run on this database yet.
async function apiUsageRevenueAccountId() {
  let acct = await ChartOfAccount.findOne({ accountNumber: "4040" }) || await ChartOfAccount.findOne({ accountName: "API Usage Revenue" });
  if (acct) return acct._id;
  acct = await ChartOfAccount.create({
    accountNumber: "4040", accountName: "API Usage Revenue", accountType: "Revenue",
    description: "API usage revenue", isActive: true
  });
  return acct._id;
}

exports.getAll = async (req, res) => {
  try {
    res.json(await Invoice.find().sort({ periodStart: -1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByCustomer = async (req, res) => {
  try {
    const rows = await Invoice.find({ customerKey: req.params.key }).sort({ periodStart: -1 });
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await Invoice.findById(req.params.id);
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DOWNLOAD THE PDF (proxied through the API so the blob container doesn't need to be public)
exports.downloadPdf = async (req, res) => {
  try {
    const row = await Invoice.findById(req.params.id);
    if (!row || !row.pdfBlobUrl) return res.status(404).end();

    const blobName = `${row.customerKey}/${row._id}.pdf`;
    const buffer = await downloadFromContainer(INVOICES_CONTAINER, blobName);
    if (!buffer) return res.status(404).json({ error: "The PDF is no longer in blob storage." });

    const periodLabel = new Date(row.periodStart).toISOString().slice(0, 7);
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="Invoice-${row.customerKey}-${periodLabel}.pdf"`);
    res.send(buffer);
  } catch (err) {
    res.status(err.statusCode || 500).json({ error: err.message });
  }
};

// GENERATE: render the PDF from the lines the browser already computed, upload it, save the row.
exports.generate = async (req, res) => {
  try {
    const input = req.body || {};
    if (!input.customerKey) return res.status(400).json({ error: "customerKey is required." });
    if (!input.companyId) return res.status(400).json({ error: "companyId is required: pick a company." });

    const invoice = await Invoice.create({
      customerKey: input.customerKey,
      customerId: input.customerId,
      customerName: input.customerName,
      periodStart: input.periodStart,
      periodEnd: input.periodEnd,
      currency: input.currency || "USD",
      totalAmount: input.totalAmount || 0,
      linesJson: JSON.stringify(input.lines || []),
      generatedDate: new Date(),
      companyId: input.companyId,
      companyName: input.companyName
    });

    const pdfBuffer = await InvoicePdf.render(input);
    const blobName = `${invoice.customerKey}/${invoice._id}.pdf`;
    const url = await uploadToContainer(INVOICES_CONTAINER, { originalname: blobName, mimetype: "application/pdf", buffer: pdfBuffer }, blobName);

    invoice.pdfBlobUrl = url;
    await invoice.save();

    // Post the GL entry for this period's revenue - a posting failure is logged, not fatal: the invoice/PDF
    // already stand on their own by this point.
    try {
      const accountId = await apiUsageRevenueAccountId();
      const periodEnd = new Date(invoice.periodEnd);
      const gl = await GLTransaction.create({
        year: periodEnd.getFullYear(),
        month: periodEnd.getMonth() + 1,
        accountId,
        amount: invoice.totalAmount,
        description: `Invoice #${invoice._id} - ${invoice.customerName || invoice.customerKey} API usage (${new Date(invoice.periodStart).toISOString().slice(0, 7)})`,
        companyId: invoice.companyId,
        companyName: invoice.companyName,
        isChanged: false,
        changeDate: null
      });
      invoice.glTransactionId = gl._id;
      await invoice.save();
    } catch (err) {
      console.error(`Invoice #${invoice._id}: GL posting failed - ${err.message}`);
    }

    res.json(invoice);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE (also removes the PDF from blob storage)
exports.remove = async (req, res) => {
  try {
    const row = await Invoice.findById(req.params.id);
    if (!row) return res.status(404).end();

    try {
      await deleteFromContainer(INVOICES_CONTAINER, `${row.customerKey}/${row._id}.pdf`);
    } catch {
      // the row is still removed even if blob cleanup fails
    }

    await row.deleteOne();
    res.json({ success: true, id: row._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
