// Audit/routes/tableauditrun.controller.js — port of tableauditruncontroller.cs's MapTableAuditRunEndpoints,
// "/api/TableAuditRun". "/context/:contextName" is registered before the generic "/:id" GET.
const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../../middleware/validateParams");
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/tableauditrun.controller");

router.param("id", objectIdParam);
const GROUP = "/api/TableAuditRun";

/**
 * @swagger
 * components:
 *   schemas:
 *     TableAuditRun:
 *       type: object
 *       properties:
 *         _id: { type: string }
 *         auditDate: { type: string, format: date-time }
 *         contextName: { type: string }
 *         success: { type: boolean }
 *         tablesFound: { type: integer }
 *         tablesInserted: { type: integer }
 *         tablesUpdated: { type: integer }
 *         entitiesFound: { type: integer }
 *         auditFileName: { type: string }
 *         recordedDate: { type: string, format: date-time }
 * /api/TableAuditRun/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get every table-audit run, newest first (port of ITableAuditRunService01.GetAll01)
 *     tags: [TableAuditRun]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Record a table-audit run (port of ITableAuditRunService01.Create01)
 *     tags: [TableAuditRun]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/TableAuditRun' } } } }
 *     responses: { 201: { description: Created }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/TableAuditRun/context/{contextName}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Every run for one DbContext, newest first (port of ITableAuditRunService01.GetByContext01)
 *     tags: [TableAuditRun]
 *     parameters: [{ in: path, name: contextName, required: true, schema: { type: string } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/TableAuditRun/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a table-audit run by id, or [] when there is none (port of ITableAuditRunService01.GetById01)
 *     tags: [TableAuditRun]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a table-audit run - housekeeping, not surfaced in the UI (port of ITableAuditRunService01.Delete01)
 *     tags: [TableAuditRun]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 */
router.get(secure("/"), fusionAuth, controller.getAll);
credentialHint(router, GROUP, "GET", "/");
router.get(secure("/context/:contextName"), fusionAuth, controller.getByContext);
credentialHint(router, GROUP, "GET", "/context/:contextName");
router.get(secure("/:id"), fusionAuth, controller.getById);
credentialHint(router, GROUP, "GET", "/:id");
router.post(secure("/"), fusionAuth, controller.create);
credentialHint(router, GROUP, "POST", "/");
router.delete(secure("/:id"), fusionAuth, controller.remove);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;

/**
 * @swagger
 * /api/TableAuditRun:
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
 * /api/TableAuditRun/context/{contextName}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - in: path
 *         name: contextName
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/TableAuditRun/{id}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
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
