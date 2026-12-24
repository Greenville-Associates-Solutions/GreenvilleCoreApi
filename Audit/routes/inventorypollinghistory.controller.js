// Audit/routes/inventorypollinghistory.controller.js — port of inventorypollinghistory.controller.cs's
// MapInventoryPollingHistoryEndpoints, "/api/inventorypollinghistory". The C# source validated credentials
// inline per-route (no FusionAuth.Filter/MapCredentialHints) - normalized here to the same secure()/fusionAuth
// middleware every other Audit/Security route in this app uses, same end-user-visible behavior.
const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../../middleware/validateParams");
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/inventorypollinghistory.controller");

router.param("id", objectIdParam);
const GROUP = "/api/inventorypollinghistory";

/**
 * @swagger
 * components:
 *   schemas:
 *     InventoryPollingHistory:
 *       type: object
 *       properties:
 *         _id: { type: string }
 *         inventoryType: { type: string, description: "DatabaseServer | WebServer | LoadBalancer | ApiHost | Webpage" }
 *         inventoryId: { type: string }
 *         targetName: { type: string }
 *         host: { type: string }
 *         port: { type: integer }
 *         lastPoll: { type: integer }
 *         previousPoll: { type: integer }
 *         pollDate: { type: string, format: date-time }
 *         previousPollDate: { type: string, format: date-time }
 *         status: { type: string, description: "Up | Down | Degraded" }
 *         errorMessage: { type: string }
 * /api/inventorypollinghistory/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get the full polling history, newest first (port of InventoryPollingHistoryController getAll)
 *     tags: [InventoryPollingHistory]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/inventorypollinghistory/type/{inventoryType}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Full history for one inventory type, newest first (port of InventoryPollingHistoryController getByType)
 *     tags: [InventoryPollingHistory]
 *     parameters: [{ in: path, name: inventoryType, required: true, schema: { type: string } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/inventorypollinghistory/item/{inventoryId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Full history for one item, newest first (port of InventoryPollingHistoryController getByItem)
 *     tags: [InventoryPollingHistory]
 *     parameters: [{ in: path, name: inventoryId, required: true, schema: { type: string } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/inventorypollinghistory/latest/{inventoryType}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: One row per item (its most recent poll) for a type - a "current status" view (port of InventoryPollingHistoryController getLatest)
 *     tags: [InventoryPollingHistory]
 *     parameters: [{ in: path, name: inventoryType, required: true, schema: { type: string } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/inventorypollinghistory/probe/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: TCP-probe host:port, classify Up/Degraded/Down, and save the result (port of InventoryPollingHistoryController probe)
 *     tags: [InventoryPollingHistory]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { type: object, properties: { inventoryType: { type: string }, inventoryId: { type: string }, targetName: { type: string }, host: { type: string }, port: { type: integer }, timeoutMs: { type: integer }, degradedMs: { type: integer } } } } } }
 *     responses: { 200: { description: OK }, 400: { description: Bad request }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/inventorypollinghistory/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a polling-history row - housekeeping, not surfaced in the UI (port of InventoryPollingHistoryController delete)
 *     tags: [InventoryPollingHistory]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: "{ success, id }" }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 */
router.get(secure("/"), fusionAuth, controller.getAll);
credentialHint(router, GROUP, "GET", "/");
router.get(secure("/type/:inventoryType"), fusionAuth, controller.getByType);
credentialHint(router, GROUP, "GET", "/type/:inventoryType");
router.get(secure("/item/:inventoryId"), fusionAuth, controller.getByItem);
credentialHint(router, GROUP, "GET", "/item/:inventoryId");
router.get(secure("/latest/:inventoryType"), fusionAuth, controller.getLatest);
credentialHint(router, GROUP, "GET", "/latest/:inventoryType");
router.post(secure("/probe"), fusionAuth, controller.probe);
credentialHint(router, GROUP, "POST", "/probe");
router.delete(secure("/:id"), fusionAuth, controller.remove);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;

/**
 * @swagger
 * /api/inventorypollinghistory:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/inventorypollinghistory/type/{inventoryType}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - in: path
 *         name: inventoryType
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/inventorypollinghistory/item/{inventoryId}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - in: path
 *         name: inventoryId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/inventorypollinghistory/latest/{inventoryType}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - in: path
 *         name: inventoryType
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/inventorypollinghistory/probe:
 *   post:
 *     summary: "POST credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/inventorypollinghistory/{id}:
 *   delete:
 *     summary: "DELETE credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - $ref: '#/components/parameters/MongoId'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
