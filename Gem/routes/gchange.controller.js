// Gem/routes/gchange.controller.js — port of GchangeEndpoints's MapGchangeEndpoints, "/api/Gchange".
const express = require("express");
const router = express.Router();
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/gchange.controller");

const GROUP = "/api/Gchange";

/**
 * @swagger
 * components:
 *   schemas:
 *     Gchange:
 *       type: object
 *       properties:
 *         id: { type: integer }
 *         auditorId: { type: integer, nullable: true }
 *         changeid: { type: integer, nullable: true }
 *         workeffortsize: { type: string, nullable: true }
 *         busunit: { type: string, nullable: true }
 *         engineerid: { type: string, nullable: true }
 *         description: { type: string, nullable: true }
 *         status: { type: string, nullable: true }
 *         approvalid: { type: string, nullable: true }
 *         changestart: { type: string, format: date, nullable: true }
 *         changeend: { type: string, format: date, nullable: true }
 *         holdinfo: { type: string, nullable: true }
 *         comments: { type: string, nullable: true }
 *         inventoryid: { type: string, nullable: true }
 *         instanceid: { type: string, nullable: true }
 * /api/Gchange/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all Gchange records (port of GchangeEndpoints GET /)
 *     tags: [Gchange]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create a Gchange record (port of GchangeEndpoints POST /)
 *     tags: [Gchange]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/Gchange' } } } }
 *     responses: { 201: { description: Created }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/Gchange/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a Gchange record by id (port of GchangeEndpoints GET /{id})
 *     tags: [Gchange]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update a Gchange record (port of GchangeEndpoints PUT /{id})
 *     tags: [Gchange]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 202: { description: Accepted }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a Gchange record (port of GchangeEndpoints DELETE /{id})
 *     tags: [Gchange]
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
 * /api/Gchange:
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
 * /api/Gchange/{id}:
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
