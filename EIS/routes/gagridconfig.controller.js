// EIS/routes/gagridconfig.controller.js — port of GagridconfigController's MapGagridconfigEndpoints, "/api/gagridconfig".
const express = require("express");
const router = express.Router();
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/gagridconfig.controller");

const GROUP = "/api/gagridconfig";

/**
 * @swagger
 * components:
 *   schemas:
 *     Gagridconfig:
 *       type: object
 *       properties:
 *         id: { type: integer }
 *         regionid: { type: integer, nullable: true }
 *         gridinstance: { type: string, nullable: true }
 *         nodeid: { type: integer, nullable: true }
 *         nodename: { type: string, nullable: true }
 *         sqllocaltype: { type: string, nullable: true }
 *         nodedbms1: { type: string, nullable: true }
 *         nodedbm1sid: { type: string, nullable: true }
 *         node1ip: { type: string, nullable: true }
 *         node1port: { type: string, nullable: true }
 *         nodedbms2: { type: string, nullable: true }
 *         nodedbm2sid: { type: string, nullable: true }
 *         node2ip: { type: string, nullable: true }
 *         node2port: { type: string, nullable: true }
 *         nodedbms3: { type: string, nullable: true }
 *         nodedbm3sid: { type: string, nullable: true }
 *         node3ip: { type: string, nullable: true }
 *         node3port: { type: string, nullable: true }
 * /api/gagridconfig/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all Gagridconfig records (port of GagridconfigController GET /)
 *     tags: [Gagridconfig]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create a Gagridconfig record (port of GagridconfigController POST /)
 *     tags: [Gagridconfig]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/Gagridconfig' } } } }
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/gagridconfig/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a Gagridconfig record by id (port of GagridconfigController GET /{id})
 *     tags: [Gagridconfig]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update a Gagridconfig record, fields in the body are copied (port of GagridconfigController PUT /{id})
 *     tags: [Gagridconfig]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a Gagridconfig record (port of GagridconfigController DELETE /{id})
 *     tags: [Gagridconfig]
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
 * /api/gagridconfig:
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
 * /api/gagridconfig/{id}:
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
