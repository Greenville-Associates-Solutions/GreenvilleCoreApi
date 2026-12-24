const mongoose = require('mongoose');
const { randomUUID } = require('crypto');

const BatchSchema = new mongoose.Schema({
  id: { type: Number, required: true },
  batchname: { type: String, required: true, maxlength: 255 },
  batchguid: { type: String, default: () => randomUUID() },
  filelocationpath: { type: String, maxlength: 1000 },
  batchtype: { type: Number },
  batchstatus: { type: Number },
  description: { type: String, maxlength: 255 },
  aimodelversioninfo: { type: String },
  apihostid: { type: Number },
  batchstart: { type: Date },
  batchend: { type: Date },
  qtystart: { type: Number },
  qtyend: { type: Number },
  qtyexpected: { type: Number },
  qtyactual: { type: Number },
  qtyerror: { type: Number },
  qty: { type: Number },
  endpointsprocessed: { type: Number },
  totalunittests: { type: Number },
  insertdate: { type: Date },
  lastupdatedate: { type: Date },
  softdeletedate: { type: Date, default: null },
  isdeleted: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.models.Batch || mongoose.model('Batch', BatchSchema);
