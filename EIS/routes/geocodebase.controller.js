// EIS/routes/geocodebase.controller.js — port of GeocodeBaseController's MapGeocodeBaseEndpoints, "/api/geocodebase".
const express = require("express");
const router = express.Router();
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/geocodebase.controller");

const GROUP = "/api/geocodebase";

/**
 * @swagger
 * components:
 *   schemas:
 *     GeocodeBase:
 *       type: object
 *       properties:
 *         id: { type: integer }
 *         latitude: { type: integer, nullable: true }
 *         longitude: { type: integer, nullable: true }
 *         city: { type: string, nullable: true }
 *         locale1: { type: string, nullable: true }
 *         locale2: { type: string, nullable: true }
 *         locale3: { type: string, nullable: true }
 *         locale4: { type: string, nullable: true }
 *         neighborhood: { type: string, nullable: true }
 *         adminDistrict: { type: string, nullable: true }
 *         adminDistrictCode: { type: string, nullable: true }
 *         postalCode: { type: string, nullable: true }
 *         postalKey: { type: string, nullable: true }
 *         country: { type: string, nullable: true }
 *         countryCode: { type: string, nullable: true }
 *         ianaTimeZone: { type: string, nullable: true }
 *         displayName: { type: string, nullable: true }
 *         dstEnd: { type: string, format: date-time, nullable: true }
 *         dstStart: { type: string, format: date-time, nullable: true }
 *         dmaCd: { type: string, nullable: true }
 *         placeId: { type: string, nullable: true }
 *         featureId: { type: string, nullable: true }
 *         disputedArea: { type: boolean, nullable: true }
 *         disputedCountries: { type: string, nullable: true }
 *         disputedCountryCodes: { type: string, nullable: true }
 *         disputedCustomers: { type: string, nullable: true }
 *         disputedShowCountry: { type: string, nullable: true }
 *         canonicalCityId: { type: string, nullable: true }
 *         countyId: { type: string, nullable: true }
 *         locId: { type: string, nullable: true }
 *         locationCategory: { type: string, nullable: true }
 *         pollenId: { type: string, nullable: true }
 *         pwsId: { type: string, nullable: true }
 *         regionalSatellite: { type: string, nullable: true }
 *         tideId: { type: string, nullable: true }
 *         type: { type: string, nullable: true }
 *         zoneId: { type: string, nullable: true }
 *         airportName: { type: string, nullable: true }
 *         displayContext: { type: string, nullable: true }
 *         icaoCode: { type: string, nullable: true }
 *         iataCode: { type: string, nullable: true }
 * /api/geocodebase/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all GeocodeBase records (port of GeocodeBaseController GET /)
 *     tags: [GeocodeBase]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create a GeocodeBase record (port of GeocodeBaseController POST /)
 *     tags: [GeocodeBase]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/GeocodeBase' } } } }
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/geocodebase/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a GeocodeBase record by id (port of GeocodeBaseController GET /{id})
 *     tags: [GeocodeBase]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update a GeocodeBase record, fields in the body are copied (port of GeocodeBaseController PUT /{id})
 *     tags: [GeocodeBase]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a GeocodeBase record (port of GeocodeBaseController DELETE /{id})
 *     tags: [GeocodeBase]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 */
router.get(secure("/"), fusionAuth, controller.getAll);
credentialHint(router, GROUP, "GET", "/");
router.post(secure("/"), fusionAuth, controller.create);
credentialHint(router, GROUP, "POST", "/");
router.get(secure("/:id"), fusionAuth, controller.getById);
credentialHint(router, GROUP, "GET", "/:id");
router.put(secure("/:id"), fusionAuth, controller.update);
credentialHint(router, GROUP, "PUT", "/:id");
router.delete(secure("/:id"), fusionAuth, controller.remove);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;

/**
 * @swagger
 * /api/geocodebase:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *   post:
 *     summary: "POST credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/geocodebase/{id}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *   put:
 *     summary: "PUT credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *   delete:
 *     summary: "DELETE credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
