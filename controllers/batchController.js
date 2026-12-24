const mongoose = require('mongoose');
const Batch = require('../models/Batch');
const AuditCatalogue = require('../Audit/models/auditcatalogue.model');

const batchCounterSchema = new mongoose.Schema(
  { _id: String, seq: Number },
  { collection: 'counters', versionKey: false }
);
const BatchCounter = mongoose.models.BatchCounter ||
  mongoose.model('BatchCounter', batchCounterSchema);

const BATCH_FIELDS = [
  'batchname',
  'filelocationpath',
  'batchtype',
  'batchstatus',
  'description',
  'aimodelversioninfo',
  'apihostid',
  'batchstart',
  'batchend',
  'qtystart',
  'qtyend',
  'qtyexpected',
  'qtyactual',
  'qtyerror',
  'qty',
  'endpointsprocessed'
];

function readBatchFields(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return null;

  const fields = {};
  for (const field of BATCH_FIELDS) {
    const key = Object.keys(body).find(name => name.toLowerCase() === field);
    if (key !== undefined) fields[field] = body[key];
  }
  return fields;
}

async function calculateTotalUnitTests(endpointsProcessed, qty) {
  const endpoints = endpointsProcessed ?? qty;
  if (endpoints == null) return null;
  const activeCatalogueCount = await AuditCatalogue.countDocuments({ isActive: true });
  return activeCatalogueCount * endpoints;
}

async function nextBatchId() {
  const lastBatch = await Batch.findOne().sort({ id: -1 }).select({ id: 1 }).lean();
  const currentMax = Number.isFinite(lastBatch?.id) ? lastBatch.id : 0;
  await BatchCounter.updateOne(
    { _id: 'Batch' },
    { $max: { seq: currentMax } },
    { upsert: true }
  );
  const counter = await BatchCounter.findOneAndUpdate(
    { _id: 'Batch' },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );
  return counter.seq;
}

exports.getAllBatches = async (req, res) => {
  try {
    const batches = await Batch.find({ isdeleted: { $ne: true } }).sort({ id: -1 });
    res.json(batches);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getBatchById = async (req, res) => {
  try {
    const batch = await Batch.findOne({ id: req.params.id, isdeleted: { $ne: true } });
    if (!batch) {
      return res.status(404).json({ message: 'Batch not found' });
    }
    res.json(batch);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getBatchUnitTestTotal = async (req, res) => {
  try {
    const [result] = await Batch.aggregate([
      { $match: { isdeleted: { $ne: true } } },
      { $group: { _id: null, total: { $sum: { $ifNull: ['$totalunittests', 0] } } } }
    ]);
    res.json({ totalUnitTestsRunAllTime: result?.total ?? 0 });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createBatch = async (req, res) => {
  try {
    const fields = readBatchFields(req.body);
    if (!fields || typeof fields.batchname !== 'string' || !fields.batchname.trim()) {
      return res.status(400).json({ error: 'BatchName is required.' });
    }

    const now = new Date();
    const batch = new Batch({
      ...fields,
      id: await nextBatchId(),
      totalunittests: await calculateTotalUnitTests(fields.endpointsprocessed, fields.qty),
      insertdate: now,
      lastupdatedate: now,
      softdeletedate: null,
      isdeleted: false
    });
    const saved = await batch.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateBatch = async (req, res) => {
  try {
    const fields = readBatchFields(req.body);
    if (!fields) return res.status(400).json({ error: 'A JSON object is required.' });

    const batch = await Batch.findOne({ id: req.params.id });
    if (!batch) return res.status(404).json({ message: 'Batch not found' });

    for (const [field, value] of Object.entries(fields)) {
      if (field !== 'batchname' || (typeof value === 'string' && value.trim())) {
        batch[field] = value;
      }
    }
    batch.totalunittests = await calculateTotalUnitTests(batch.endpointsprocessed, batch.qty);
    batch.lastupdatedate = new Date();

    const saved = await batch.save();
    res.json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteBatch = async (req, res) => {
  try {
    const batch = await Batch.findOne({ id: req.params.id });
    if (!batch) return res.status(404).json({ message: 'Batch not found' });

    batch.isdeleted = true;
    batch.softdeletedate = new Date();
    await batch.save();
    res.json({ success: true, id: Number(req.params.id) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
