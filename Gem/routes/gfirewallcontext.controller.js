// Gem/routes/gfirewallcontext.controller.js — port of GfirewallcontextEndpoints's MapGfirewallcontextEndpoints, "/api/Gfirewallcontext".
const express = require("express");
const router = express.Router();
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/gfirewallcontext.controller");

const GROUP = "/api/Gfirewallcontext";

/**
 * @swagger
 * components:
 *   schemas:
 *     Gfirewallcontext:
 *       type: object
 *       properties:
 *         id: { type: integer }
 *         auditorId: { type: integer, nullable: true }
 *         firewallid: { type: string, nullable: true }
 *         contextid: { type: string, nullable: true }
 *         description: { type: string, nullable: true }
 *         ipaddress: { type: string, nullable: true }
 *         telemetryipaddress: { type: string, nullable: true }
 *         vpnid1: { type: string, nullable: true }
 *         vpnid2: { type: string, nullable: true }
 *         inventoryid: { type: string, nullable: true }
 *         instanceid: { type: integer, nullable: true }
 *         custid: { type: integer, nullable: true }
 *         serialnumber: { type: string, nullable: true }
 *         regionid: { type: integer, nullable: true }
 *         siteid: { type: integer, nullable: true }
 * /api/Gfirewallcontext/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all Gfirewallcontext records (port of GfirewallcontextEndpoints GET /)
 *     tags: [Gfirewallcontext]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create a Gfirewallcontext record (port of GfirewallcontextEndpoints POST /)
 *     tags: [Gfirewallcontext]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/Gfirewallcontext' } } } }
 *     responses: { 201: { description: Created }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/Gfirewallcontext/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a Gfirewallcontext record by id (port of GfirewallcontextEndpoints GET /{id})
 *     tags: [Gfirewallcontext]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update a Gfirewallcontext record (port of GfirewallcontextEndpoints PUT /{id})
 *     tags: [Gfirewallcontext]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 202: { description: Accepted }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a Gfirewallcontext record (port of GfirewallcontextEndpoints DELETE /{id})
 *     tags: [Gfirewallcontext]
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
 * /api/Gfirewallcontext:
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
 * /api/Gfirewallcontext/{id}:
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
