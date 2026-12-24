// EIS/models/geocodebase.model.js — port of analyticsgen4v5/Models/GeocodeBase.cs (Enterprise.Models.GeocodeBase).
// Id is a real external identity column (EF/SQL Server identity), not a Mongo ObjectId - kept as an explicit
// number, matching this app's legacy flat-id convention for tables with real pre-existing numeric-id FKs.
const mongoose = require("mongoose");

const geocodebaseSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    latitude: { type: Number, default: null },
    longitude: { type: Number, default: null },
    city: { type: String, trim: true, default: null },
    locale1: { type: String, trim: true, default: null },
    locale2: { type: String, trim: true, default: null },
    locale3: { type: String, trim: true, default: null },
    locale4: { type: String, trim: true, default: null },
    neighborhood: { type: String, trim: true, default: null },
    adminDistrict: { type: String, trim: true, default: null },
    adminDistrictCode: { type: String, trim: true, default: null },
    postalCode: { type: String, trim: true, default: null },
    postalKey: { type: String, trim: true, default: null },
    country: { type: String, trim: true, default: null },
    countryCode: { type: String, trim: true, default: null },
    ianaTimeZone: { type: String, trim: true, default: null },
    displayName: { type: String, trim: true, default: null },
    dstEnd: { type: Date, default: null },
    dstStart: { type: Date, default: null },
    dmaCd: { type: String, trim: true, default: null },
    placeId: { type: String, trim: true, default: null },
    featureId: { type: String, trim: true, default: null },
    disputedArea: { type: Boolean, default: null },
    disputedCountries: { type: String, trim: true, default: null },
    disputedCountryCodes: { type: String, trim: true, default: null },
    disputedCustomers: { type: String, trim: true, default: null },
    disputedShowCountry: { type: String, trim: true, default: null },
    canonicalCityId: { type: String, trim: true, default: null },
    countyId: { type: String, trim: true, default: null },
    locId: { type: String, trim: true, default: null },
    locationCategory: { type: String, trim: true, default: null },
    pollenId: { type: String, trim: true, default: null },
    pwsId: { type: String, trim: true, default: null },
    regionalSatellite: { type: String, trim: true, default: null },
    tideId: { type: String, trim: true, default: null },
    type: { type: String, trim: true, default: null },
    zoneId: { type: String, trim: true, default: null },
    airportName: { type: String, trim: true, default: null },
    displayContext: { type: String, trim: true, default: null },
    icaoCode: { type: String, trim: true, default: null },
    iataCode: { type: String, trim: true, default: null }
  },
  { collection: "GeocodeBases" }
);
geocodebaseSchema.index({ id: 1 }, { unique: true });

module.exports = mongoose.models.GeocodeBase || mongoose.model("GeocodeBase", geocodebaseSchema);
