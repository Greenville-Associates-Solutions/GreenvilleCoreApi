// Audit/routes/auditazurenetworking.controller.js — port of AuditDumpAzureNetworkConfig.cs's
// MapAuditAzureNetworking, "/audit/azurenetworking" (no /api prefix, matching the C# original exactly).
const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../../middleware/validateParams");
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/auditazurenetworking.controller");

router.param("id", objectIdParam);
const GROUP = "/audit/azurenetworking";

/**
 * @swagger
 * components:
 *   schemas:
 *     AzureNetworkAuditResult:
 *       type: object
 *       properties:
 *         success: { type: boolean }
 *         id: { type: string }
 *         createdDate: { type: string, format: date-time }
 *         fileName: { type: string }
 *         blobSize: { type: number }
 *         report: { type: object, description: "Parsed JSON report (null if it failed to parse)" }
 *         rawText: { type: string, description: "Only present if report couldn't be parsed as JSON" }
 * /audit/azurenetworking/dump/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Run the Azure network audit now and store the result (port of AzureNetworkingDump)
 *     tags: [AzureNetworking]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK, content: { application/json: { schema: { $ref: '#/components/schemas/AzureNetworkAuditResult' } } } }, 400: { description: Bad request }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /audit/azurenetworking/latest/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: The latest stored Azure network audit report (port of AzureNetworkingLatest)
 *     tags: [AzureNetworking]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: None stored yet }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /audit/azurenetworking/history/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: The last 50 runs, no report text (port of AzureNetworkingHistory)
 *     tags: [AzureNetworking]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /audit/azurenetworking/run/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: One stored report by AuditBlob id (port of AzureNetworkingRun)
 *     tags: [AzureNetworking]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 */
router.post(secure("/dump"), fusionAuth, controller.dump);
credentialHint(router, GROUP, "POST", "/dump");
router.get(secure("/latest"), fusionAuth, controller.latest);
credentialHint(router, GROUP, "GET", "/latest");
router.get(secure("/history"), fusionAuth, controller.history);
credentialHint(router, GROUP, "GET", "/history");
router.get(secure("/run/:id"), fusionAuth, controller.run);
credentialHint(router, GROUP, "GET", "/run/:id");

module.exports = router;

/**
 * @swagger
 * /audit/azurenetworking/dump:
 *   post:
 *     summary: "POST credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /audit/azurenetworking/latest:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /audit/azurenetworking/history:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /audit/azurenetworking/run/{id}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - $ref: '#/components/parameters/MongoId'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
