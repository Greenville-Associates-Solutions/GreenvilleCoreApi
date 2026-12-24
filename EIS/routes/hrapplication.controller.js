// EIS/routes/hrapplication.controller.js — port of HRApplicationController's MapHRApplicationEndpoints, "/api/hrapplication".
const express = require("express");
const router = express.Router();
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/hrapplication.controller");

const GROUP = "/api/hrapplication";

/**
 * @swagger
 * components:
 *   schemas:
 *     HRApplication:
 *       type: object
 *       properties:
 *         id: { type: integer }
 *         applicationID: { type: integer, nullable: true }
 *         firstName: { type: string, nullable: true }
 *         lastName: { type: string, nullable: true }
 *         email: { type: string, nullable: true }
 *         cellPhone: { type: string, nullable: true }
 *         homePhone: { type: string, nullable: true }
 *         streetAddress: { type: string, nullable: true }
 *         city: { type: string, nullable: true }
 *         state: { type: string, nullable: true }
 *         zipCode: { type: string, nullable: true }
 *         country: { type: string, nullable: true }
 *         linkedInURL: { type: string, nullable: true }
 *         resumeBlobURL: { type: string, nullable: true }
 *         sSN: { type: string, nullable: true }
 *         prohibitedFromFutureActions: { type: boolean, nullable: true }
 *         applicationDate: { type: string, format: date-time, nullable: true }
 *         applicationStatus: { type: string, nullable: true }
 * /api/hrapplication/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all HRApplication records (port of HRApplicationController GET /)
 *     tags: [HRApplication]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create a HRApplication record (port of HRApplicationController POST /)
 *     tags: [HRApplication]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/HRApplication' } } } }
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/hrapplication/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a HRApplication record by id (port of HRApplicationController GET /{id})
 *     tags: [HRApplication]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update a HRApplication record, fields in the body are copied (port of HRApplicationController PUT /{id})
 *     tags: [HRApplication]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a HRApplication record (port of HRApplicationController DELETE /{id})
 *     tags: [HRApplication]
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
 * /api/hrapplication:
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
 * /api/hrapplication/{id}:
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
