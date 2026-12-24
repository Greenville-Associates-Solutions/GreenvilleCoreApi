// EIS/routes/empdependent.controller.js — port of EmpdependentController's MapEmpdependentEndpoints, "/api/empdependent".
const express = require("express");
const router = express.Router();
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/empdependent.controller");

const GROUP = "/api/empdependent";

/**
 * @swagger
 * components:
 *   schemas:
 *     Empdependent:
 *       type: object
 *       properties:
 *         id: { type: integer }
 *         employeeID: { type: string, nullable: true }
 *         dependentID: { type: integer, nullable: true }
 *         firstName: { type: string, nullable: true }
 *         middleName: { type: string, nullable: true }
 *         lastName: { type: string, nullable: true }
 *         relationship: { type: string, nullable: true }
 *         gender: { type: string, nullable: true }
 *         address1: { type: string, nullable: true }
 *         address2: { type: string, nullable: true }
 *         city: { type: string, nullable: true }
 *         state: { type: string, nullable: true }
 *         zip: { type: string, nullable: true }
 *         country: { type: string, nullable: true }
 *         sSN: { type: string, nullable: true }
 *         birthDate: { type: string, format: date-time, nullable: true }
 *         telephone: { type: string, nullable: true }
 * /api/empdependent/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all Empdependent records (port of EmpdependentController GET /)
 *     tags: [Empdependent]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create a Empdependent record (port of EmpdependentController POST /)
 *     tags: [Empdependent]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/Empdependent' } } } }
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/empdependent/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a Empdependent record by id (port of EmpdependentController GET /{id})
 *     tags: [Empdependent]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update a Empdependent record, fields in the body are copied (port of EmpdependentController PUT /{id})
 *     tags: [Empdependent]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a Empdependent record (port of EmpdependentController DELETE /{id})
 *     tags: [Empdependent]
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
 * /api/empdependent:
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
 * /api/empdependent/{id}:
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
