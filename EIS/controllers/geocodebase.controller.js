// EIS/controllers/geocodebase.controller.js — port of analyticsgen4v5/EISControllers/GeocodeBase.controller.cs (GeocodeBaseController).
const GeocodeBase = require("../models/geocodebase.model");

exports.getAll = async (req, res) => {
  try {
    res.json(await GeocodeBase.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const row = await GeocodeBase.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const row = await GeocodeBase.create(req.body);
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Gen5 partial update: only fields present in the JSON body are touched - one left out is left as it is.
exports.update = async (req, res) => {
  try {
    const row = await GeocodeBase.findOne({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();

    const input = req.body || {};
    if (Object.prototype.hasOwnProperty.call(input, "latitude")) row.latitude = input.latitude;
    if (Object.prototype.hasOwnProperty.call(input, "longitude")) row.longitude = input.longitude;
    if (Object.prototype.hasOwnProperty.call(input, "city")) row.city = input.city;
    if (Object.prototype.hasOwnProperty.call(input, "locale1")) row.locale1 = input.locale1;
    if (Object.prototype.hasOwnProperty.call(input, "locale2")) row.locale2 = input.locale2;
    if (Object.prototype.hasOwnProperty.call(input, "locale3")) row.locale3 = input.locale3;
    if (Object.prototype.hasOwnProperty.call(input, "locale4")) row.locale4 = input.locale4;
    if (Object.prototype.hasOwnProperty.call(input, "neighborhood")) row.neighborhood = input.neighborhood;
    if (Object.prototype.hasOwnProperty.call(input, "adminDistrict")) row.adminDistrict = input.adminDistrict;
    if (Object.prototype.hasOwnProperty.call(input, "adminDistrictCode")) row.adminDistrictCode = input.adminDistrictCode;
    if (Object.prototype.hasOwnProperty.call(input, "postalCode")) row.postalCode = input.postalCode;
    if (Object.prototype.hasOwnProperty.call(input, "postalKey")) row.postalKey = input.postalKey;
    if (Object.prototype.hasOwnProperty.call(input, "country")) row.country = input.country;
    if (Object.prototype.hasOwnProperty.call(input, "countryCode")) row.countryCode = input.countryCode;
    if (Object.prototype.hasOwnProperty.call(input, "ianaTimeZone")) row.ianaTimeZone = input.ianaTimeZone;
    if (Object.prototype.hasOwnProperty.call(input, "displayName")) row.displayName = input.displayName;
    if (Object.prototype.hasOwnProperty.call(input, "dstEnd")) row.dstEnd = input.dstEnd;
    if (Object.prototype.hasOwnProperty.call(input, "dstStart")) row.dstStart = input.dstStart;
    if (Object.prototype.hasOwnProperty.call(input, "dmaCd")) row.dmaCd = input.dmaCd;
    if (Object.prototype.hasOwnProperty.call(input, "placeId")) row.placeId = input.placeId;
    if (Object.prototype.hasOwnProperty.call(input, "featureId")) row.featureId = input.featureId;
    if (Object.prototype.hasOwnProperty.call(input, "disputedArea")) row.disputedArea = input.disputedArea;
    if (Object.prototype.hasOwnProperty.call(input, "disputedCountries")) row.disputedCountries = input.disputedCountries;
    if (Object.prototype.hasOwnProperty.call(input, "disputedCountryCodes")) row.disputedCountryCodes = input.disputedCountryCodes;
    if (Object.prototype.hasOwnProperty.call(input, "disputedCustomers")) row.disputedCustomers = input.disputedCustomers;
    if (Object.prototype.hasOwnProperty.call(input, "disputedShowCountry")) row.disputedShowCountry = input.disputedShowCountry;
    if (Object.prototype.hasOwnProperty.call(input, "canonicalCityId")) row.canonicalCityId = input.canonicalCityId;
    if (Object.prototype.hasOwnProperty.call(input, "countyId")) row.countyId = input.countyId;
    if (Object.prototype.hasOwnProperty.call(input, "locId")) row.locId = input.locId;
    if (Object.prototype.hasOwnProperty.call(input, "locationCategory")) row.locationCategory = input.locationCategory;
    if (Object.prototype.hasOwnProperty.call(input, "pollenId")) row.pollenId = input.pollenId;
    if (Object.prototype.hasOwnProperty.call(input, "pwsId")) row.pwsId = input.pwsId;
    if (Object.prototype.hasOwnProperty.call(input, "regionalSatellite")) row.regionalSatellite = input.regionalSatellite;
    if (Object.prototype.hasOwnProperty.call(input, "tideId")) row.tideId = input.tideId;
    if (Object.prototype.hasOwnProperty.call(input, "type")) row.type = input.type;
    if (Object.prototype.hasOwnProperty.call(input, "zoneId")) row.zoneId = input.zoneId;
    if (Object.prototype.hasOwnProperty.call(input, "airportName")) row.airportName = input.airportName;
    if (Object.prototype.hasOwnProperty.call(input, "displayContext")) row.displayContext = input.displayContext;
    if (Object.prototype.hasOwnProperty.call(input, "icaoCode")) row.icaoCode = input.icaoCode;
    if (Object.prototype.hasOwnProperty.call(input, "iataCode")) row.iataCode = input.iataCode;

    await row.save();
    res.json(row);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const row = await GeocodeBase.findOneAndDelete({ id: Number(req.params.id) });
    if (!row) return res.status(404).end();
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
