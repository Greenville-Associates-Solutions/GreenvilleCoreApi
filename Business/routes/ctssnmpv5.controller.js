// Business/routes/ctssnmpv5.controller.js — port of Ctssnmpv5Endpoints's MapCtssnmpv5Endpoints, "/api/Ctssnmpv5".
const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../../middleware/validateParams");
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/ctssnmpv5.controller");

router.param("id", objectIdParam);
const GROUP = "/api/Ctssnmpv5";

/**
 * @swagger
 * components:
 *   schemas:
 *     Ctssnmpv5:
 *       type: object
 *       properties:
 *         _id: { type: string }
 *         trapId: { type: string, nullable: true }
 *         sourceIp: { type: string, nullable: true }
 *         messageGuid: { type: string }
 *         receivedUtc: { type: string, format: date-time }
 *         lat: { type: string, nullable: true }
 *         long: { type: string, nullable: true }
 *         vCellId: { type: string, nullable: true, description: Server-stamped only, never client-settable }
 *         vCellMatchMethod: { type: string, nullable: true, description: Server-stamped only, never client-settable }
 * /api/Ctssnmpv5/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all SNMPv5 trap records (port of Ctssnmpv5Endpoints GET /)
 *     tags: [Ctssnmpv5]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create a trap record; MessageGuid/ReceivedUtc default when omitted (port of Ctssnmpv5Endpoints POST /)
 *     tags: [Ctssnmpv5]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/Ctssnmpv5' } } } }
 *     responses: { 201: { description: Created }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/Ctssnmpv5/resolve-vcells/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Backfill vCellId/VCellMatchMethod on candidate records (?all=true re-resolves every record with a Lat/Long) (port of Ctssnmpv5Endpoints POST /resolve-vcells)
 *     tags: [Ctssnmpv5]
 *     parameters: [{ in: query, name: all, schema: { type: boolean } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/Ctssnmpv5/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a trap record by id (port of Ctssnmpv5Endpoints GET /{id})
 *     tags: [Ctssnmpv5]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update a trap record, fields in the body are copied (port of Ctssnmpv5Endpoints PUT /{id})
 *     tags: [Ctssnmpv5]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a trap record (port of Ctssnmpv5Endpoints DELETE /{id})
 *     tags: [Ctssnmpv5]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 */
router.get(secure("/"), fusionAuth, controller.getAll);
credentialHint(router, GROUP, "GET", "/");
router.post(secure("/"), fusionAuth, controller.create);
credentialHint(router, GROUP, "POST", "/");
router.post(secure("/resolve-vcells"), fusionAuth, controller.resolveVCells);
credentialHint(router, GROUP, "POST", "/resolve-vcells");
router.get(secure("/:id"), fusionAuth, controller.getById);
credentialHint(router, GROUP, "GET", "/:id");
router.put(secure("/:id"), fusionAuth, controller.update);
credentialHint(router, GROUP, "PUT", "/:id");
router.delete(secure("/:id"), fusionAuth, controller.remove);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;

/**
 * @swagger
 * /api/Ctssnmpv5:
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
 * /api/Ctssnmpv5/resolve-vcells:
 *   post:
 *     summary: "POST credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/Ctssnmpv5/{id}:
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
