// Audit/routes/auditendpointgrowth.controller.js — port of auditendpointgrowth.controller.cs's
// MapAuditEndpointGrowthEndpoints, "/auditendpointgrowth" (no /api prefix in the C# original - kept as-is for
// URL parity). The C# source also accepted apiusername/apipassword/token as query-string params on a bare
// path (for two legacy caller pages) alongside the usual path-segment form; this port keeps only the
// path-segment form, matching the normalized convention every other Audit/Security route in this app uses.
const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../../middleware/validateParams");
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/auditendpointgrowth.controller");

router.param("id", objectIdParam);
const GROUP = "/auditendpointgrowth";

/**
 * @swagger
 * components:
 *   schemas:
 *     AuditEndpointGrowth:
 *       type: object
 *       properties:
 *         _id: { type: string }
 *         apiName: { type: string }
 *         snapshotDate: { type: string, format: date-time }
 *         endpointCount: { type: integer }
 *         newEndpointsAdded: { type: string }
 *         applicationVersion: { type: string }
 *         publicId: { type: string }
 * /auditendpointgrowth/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all endpoint-growth snapshots, paginated (port of AuditEndpointGrowthController getAll)
 *     tags: [AuditEndpointGrowth]
 *     parameters: [{ in: query, name: page, schema: { type: integer } }, { in: query, name: pageSize, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: "{ totalCount, page, pageSize, items }" }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create an endpoint-growth snapshot (port of AuditEndpointGrowthController create)
 *     tags: [AuditEndpointGrowth]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/AuditEndpointGrowth' } } } }
 *     responses: { 201: { description: Created }, 400: { description: Bad request }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /auditendpointgrowth/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get an endpoint-growth snapshot by id (port of AuditEndpointGrowthController getById)
 *     tags: [AuditEndpointGrowth]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update an endpoint-growth snapshot, fields in the body are copied (port of AuditEndpointGrowthController update)
 *     tags: [AuditEndpointGrowth]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Soft-delete an endpoint-growth snapshot (port of AuditEndpointGrowthController softDelete)
 *     tags: [AuditEndpointGrowth]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 */
router.get(secure("/"), fusionAuth, controller.getAll);
credentialHint(router, GROUP, "GET", "/");
router.get(secure("/:id"), fusionAuth, controller.getById);
credentialHint(router, GROUP, "GET", "/:id");
router.post(secure("/"), fusionAuth, controller.create);
credentialHint(router, GROUP, "POST", "/");
router.put(secure("/:id"), fusionAuth, controller.update);
credentialHint(router, GROUP, "PUT", "/:id");
router.delete(secure("/:id"), fusionAuth, controller.remove);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;

/**
 * @swagger
 * /auditendpointgrowth:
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
 * /auditendpointgrowth/{id}:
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
