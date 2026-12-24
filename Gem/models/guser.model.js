// Gem/models/guser.model.js — port of analyticsgen4v5/GemModels/Guser.cs (GEMAPI.Models.Guser).
// Id is a real external identity column synced from the SQL Server source (see the AuditorId comment in the
// C# model), not a Mongo ObjectId - kept as an explicit number, matching this app's legacy flat-id convention
// for tables with real pre-existing numeric-id cross references.
const mongoose = require("mongoose");

const guserSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    auditorId: { type: Number, default: null },
    jid: { type: Number, default: null },
    userid: { type: String, trim: true, default: null },
    firstname: { type: String, trim: true, default: null },
    lastname: { type: String, trim: true, default: null },
    username: { type: String, trim: true, default: null },
    phone: { type: String, trim: true, default: null },
    email: { type: String, trim: true, default: null },
    address1: { type: String, trim: true, default: null },
    address2: { type: String, trim: true, default: null },
    city: { type: String, trim: true, default: null },
    region: { type: String, trim: true, default: null },
    postal: { type: String, trim: true, default: null },
    country: { type: String, trim: true, default: null },
    faxnumber: { type: String, trim: true, default: null },
    cardnumber: { type: String, trim: true, default: null },
    expirecard: { type: String, trim: true, default: null },
    securitycard: { type: String, trim: true, default: null },
    nameoncard: { type: String, trim: true, default: null },
    cardaddress1: { type: String, trim: true, default: null },
    cardaddress2: { type: String, trim: true, default: null },
    cardzip: { type: String, trim: true, default: null },
    cardregion: { type: String, trim: true, default: null },
    cardcity: { type: String, trim: true, default: null },
    cardcountry: { type: String, trim: true, default: null },
    firstproduct: { type: String, trim: true, default: null },
    registrationdate: { type: String, trim: true, default: null },
    ssduns: { type: String, trim: true, default: null },
    secondproduct: { type: String, trim: true, default: null },
    keytype: { type: String, trim: true, default: null },
    cellphone: { type: String, trim: true, default: null },
    corporatename: { type: String, trim: true, default: null },
    fullname: { type: String, trim: true, default: null }
  },
  { collection: "Gusers" }
);
guserSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.Guser || mongoose.model("Guser", guserSchema);
