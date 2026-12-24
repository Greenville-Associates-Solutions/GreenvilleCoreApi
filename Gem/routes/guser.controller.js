// Gem/routes/guser.controller.js — port of GuserEndpoints's MapGuserEndpoints, "/api/Guser".
const express = require("express");
const router = express.Router();
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/guser.controller");

const GROUP = "/api/Guser";

/**
 * @swagger
 * components:
 *   schemas:
 *     Guser:
 *       type: object
 *       properties:
 *         id: { type: integer }
 *         auditorId: { type: integer, nullable: true }
 *         jid: { type: integer, nullable: true }
 *         userid: { type: string, nullable: true }
 *         firstname: { type: string, nullable: true }
 *         lastname: { type: string, nullable: true }
 *         username: { type: string, nullable: true }
 *         phone: { type: string, nullable: true }
 *         email: { type: string, nullable: true }
 *         address1: { type: string, nullable: true }
 *         address2: { type: string, nullable: true }
 *         city: { type: string, nullable: true }
 *         region: { type: string, nullable: true }
 *         postal: { type: string, nullable: true }
 *         country: { type: string, nullable: true }
 *         faxnumber: { type: string, nullable: true }
 *         cardnumber: { type: string, nullable: true }
 *         expirecard: { type: string, nullable: true }
 *         securitycard: { type: string, nullable: true }
 *         nameoncard: { type: string, nullable: true }
 *         cardaddress1: { type: string, nullable: true }
 *         cardaddress2: { type: string, nullable: true }
 *         cardzip: { type: string, nullable: true }
 *         cardregion: { type: string, nullable: true }
 *         cardcity: { type: string, nullable: true }
 *         cardcountry: { type: string, nullable: true }
 *         firstproduct: { type: string, nullable: true }
 *         registrationdate: { type: string, nullable: true }
 *         ssduns: { type: string, nullable: true }
 *         secondproduct: { type: string, nullable: true }
 *         keytype: { type: string, nullable: true }
 *         cellphone: { type: string, nullable: true }
 *         corporatename: { type: string, nullable: true }
 *         fullname: { type: string, nullable: true }
 * /api/Guser/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all Guser records (port of GuserEndpoints GET /)
 *     tags: [Guser]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create a Guser record (port of GuserEndpoints POST /)
 *     tags: [Guser]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/Guser' } } } }
 *     responses: { 201: { description: Created }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/Guser/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a Guser record by id (port of GuserEndpoints GET /{id})
 *     tags: [Guser]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update a Guser record (port of GuserEndpoints PUT /{id})
 *     tags: [Guser]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 202: { description: Accepted }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a Guser record (port of GuserEndpoints DELETE /{id})
 *     tags: [Guser]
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
 * /api/Guser:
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
 * /api/Guser/{id}:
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
