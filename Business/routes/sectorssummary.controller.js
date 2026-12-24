// Business/routes/sectorssummary.controller.js — port of SectorssummaryEndpoints's MapSectorssummaryEndpoints, "/api/Sectorsummaries".
const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../../middleware/validateParams");
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/sectorssummary.controller");

router.param("id", objectIdParam);
const GROUP = "/api/Sectorsummaries";

/**
 * @swagger
 * components:
 *   schemas:
 *     Sectorssummary:
 *       type: object
 *       properties:
 *         _id: { type: string }
 *         company: { type: string, nullable: true }
 *         ticker: { type: string, nullable: true }
 *         sector: { type: string, nullable: true }
 *         avgdividend: { type: number, nullable: true }
 *         totaldividends: { type: number, nullable: true }
 *         priceStart: { type: number, nullable: true }
 *         priceEnd: { type: number, nullable: true }
 *         change: { type: number, nullable: true }
 *         totalreturn: { type: number, nullable: true }
 *         totalreturnover10: { type: number, nullable: true }
 *         shares500: { type: number, nullable: true }
 *         totalspend: { type: number, nullable: true }
 *         fiveyearequityproj: { type: number, nullable: true }
 *         fiveyeardivproj: { type: number, nullable: true }
 *         totalfiveyearview: { type: number, nullable: true }
 *         selected: { type: string, nullable: true }
 *         useridasstring: { type: string, nullable: true }
 *         userid: { type: integer, nullable: true }
 *         instanceId: { type: string, nullable: true }
 *         region: { type: string, nullable: true }
 *         instance: { type: string, nullable: true }
 * /api/Sectorsummaries/help/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: List this controller's endpoints (port of SectorssummaryEndpoints GET /help)
 *     tags: [Sectorssummary]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/Sectorsummaries/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all sector summaries (port of SectorssummaryEndpoints GET /)
 *     tags: [Sectorssummary]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create a sector summary (port of SectorssummaryEndpoints POST /)
 *     tags: [Sectorssummary]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/Sectorssummary' } } } }
 *     responses: { 201: { description: Created }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/Sectorsummaries/bulk/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Bulk-create sector summaries (port of SectorssummaryEndpoints POST /bulk)
 *     tags: [Sectorssummary]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { type: array, items: { $ref: '#/components/schemas/Sectorssummary' } } } } }
 *     responses: { 200: { description: OK }, 400: { description: Bad request }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/Sectorsummaries/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a sector summary by id (port of SectorssummaryEndpoints GET /{id})
 *     tags: [Sectorssummary]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update a sector summary, fields in the body are copied (port of SectorssummaryEndpoints PUT /{id})
 *     tags: [Sectorssummary]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a sector summary (port of SectorssummaryEndpoints DELETE /{id})
 *     tags: [Sectorssummary]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 */
router.get(secure("/help"), fusionAuth, controller.help);
credentialHint(router, GROUP, "GET", "/help");
router.get(secure("/"), fusionAuth, controller.getAll);
credentialHint(router, GROUP, "GET", "/");
router.post(secure("/"), fusionAuth, controller.create);
credentialHint(router, GROUP, "POST", "/");
router.post(secure("/bulk"), fusionAuth, controller.createBulk);
credentialHint(router, GROUP, "POST", "/bulk");
router.get(secure("/:id"), fusionAuth, controller.getById);
credentialHint(router, GROUP, "GET", "/:id");
router.put(secure("/:id"), fusionAuth, controller.update);
credentialHint(router, GROUP, "PUT", "/:id");
router.delete(secure("/:id"), fusionAuth, controller.remove);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;

/**
 * @swagger
 * /api/Sectorsummaries/help:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/Sectorsummaries:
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
 * /api/Sectorsummaries/bulk:
 *   post:
 *     summary: "POST credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/Sectorsummaries/{id}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - $ref: '#/components/parameters/MongoId'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *   put:
 *     summary: "PUT credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - $ref: '#/components/parameters/MongoId'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *   delete:
 *     summary: "DELETE credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - $ref: '#/components/parameters/MongoId'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
