// EIS/routes/certcalogue.controller.js — port of CertcalogueController's MapCertcalogueEndpoints, "/api/certcalogue".
const express = require("express");
const router = express.Router();
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/certcalogue.controller");

const GROUP = "/api/certcalogue";

/**
 * @swagger
 * components:
 *   schemas:
 *     Certcalogue:
 *       type: object
 *       properties:
 *         id: { type: integer }
 *         description: { type: string, nullable: true }
 *         certtype: { type: integer, nullable: true }
 *         vendor: { type: string, nullable: true }
 *         version: { type: string, nullable: true }
 *         endoflife: { type: integer, nullable: true }
 *         enddate: { type: string, nullable: true }
 *         trainingid: { type: integer, nullable: true }
 *         precursortraining1: { type: string, nullable: true }
 *         precursortraining2: { type: string, nullable: true }
 *         sku: { type: string, nullable: true }
 *         certlistcost: { type: integer, nullable: true }
 *         certlistdiscountstd: { type: integer, nullable: true }
 *         certlistdiscountvprate: { type: integer, nullable: true }
 *         certlevel: { type: string, nullable: true }
 * /api/certcalogue/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all Certcalogue records (port of CertcalogueController GET /)
 *     tags: [Certcalogue]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create a Certcalogue record (port of CertcalogueController POST /)
 *     tags: [Certcalogue]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/Certcalogue' } } } }
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/certcalogue/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a Certcalogue record by id (port of CertcalogueController GET /{id})
 *     tags: [Certcalogue]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update a Certcalogue record, fields in the body are copied (port of CertcalogueController PUT /{id})
 *     tags: [Certcalogue]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a Certcalogue record (port of CertcalogueController DELETE /{id})
 *     tags: [Certcalogue]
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
 * /api/certcalogue:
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
 * /api/certcalogue/{id}:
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
