// Gem/routes/ggrid.controller.js — port of GgridEndpoints's MapGgridEndpoints, "/api/Ggrid".
const express = require("express");
const router = express.Router();
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/ggrid.controller");

const GROUP = "/api/Ggrid";

/**
 * @swagger
 * components:
 *   schemas:
 *     Ggrid:
 *       type: object
 *       properties:
 *         id: { type: integer }
 *         auditorId: { type: integer, nullable: true }
 *         geometry: { type: string, nullable: true }
 *         gridsite1: { type: integer, nullable: true }
 *         gridnode1id: { type: integer, nullable: true }
 *         gridsite2: { type: integer, nullable: true }
 *         gridnode2id: { type: integer, nullable: true }
 *         gridsite3: { type: integer, nullable: true }
 *         gridnode3id: { type: integer, nullable: true }
 *         gridsite4: { type: integer, nullable: true }
 *         gridnode4id: { type: integer, nullable: true }
 *         gridsite5: { type: integer, nullable: true }
 *         gridnode5id: { type: integer, nullable: true }
 *         gridsite6: { type: integer, nullable: true }
 *         gridnode6id: { type: integer, nullable: true }
 *         drsite1: { type: integer, nullable: true }
 *         drnode1id: { type: integer, nullable: true }
 *         drsite2: { type: integer, nullable: true }
 *         drnode2id: { type: integer, nullable: true }
 *         rootid1: { type: integer, nullable: true }
 *         rootid2: { type: integer, nullable: true }
 *         vendor: { type: string, nullable: true }
 *         vendorid: { type: string, nullable: true }
 *         vendorgridname: { type: string, nullable: true }
 * /api/Ggrid/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all Ggrid records (port of GgridEndpoints GET /)
 *     tags: [Ggrid]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create a Ggrid record (port of GgridEndpoints POST /)
 *     tags: [Ggrid]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/Ggrid' } } } }
 *     responses: { 201: { description: Created }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/Ggrid/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a Ggrid record by id (port of GgridEndpoints GET /{id})
 *     tags: [Ggrid]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update a Ggrid record (port of GgridEndpoints PUT /{id})
 *     tags: [Ggrid]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 202: { description: Accepted }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a Ggrid record (port of GgridEndpoints DELETE /{id})
 *     tags: [Ggrid]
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
 * /api/Ggrid:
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
 * /api/Ggrid/{id}:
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
