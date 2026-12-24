// EIS/routes/emppayrolltaxcategory.controller.js — port of EmppayrolltaxcategoryController's MapEmppayrolltaxcategoryEndpoints, "/api/emppayrolltaxcategory".
const express = require("express");
const router = express.Router();
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/emppayrolltaxcategory.controller");

const GROUP = "/api/emppayrolltaxcategory";

/**
 * @swagger
 * components:
 *   schemas:
 *     Emppayrolltaxcategory:
 *       type: object
 *       properties:
 *         id: { type: integer }
 *         employeeid: { type: string, nullable: true }
 *         taxcatID: { type: integer, nullable: true }
 *         stateCode: { type: string, nullable: true }
 *         stateName: { type: string, nullable: true }
 *         taxType: { type: string, nullable: true }
 *         filingStatus: { type: string, nullable: true }
 *         startDate: { type: string, format: date-time, nullable: true }
 *         endDate: { type: string, format: date-time, nullable: true }
 *         primaryExemptions: { type: integer, nullable: true }
 *         additionalExemptions: { type: integer, nullable: true }
 *         additionalAmount: { type: integer, nullable: true }
 *         percentOfGross: { type: integer, nullable: true }
 *         isActive: { type: boolean, nullable: true }
 * /api/emppayrolltaxcategory/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all Emppayrolltaxcategory records (port of EmppayrolltaxcategoryController GET /)
 *     tags: [Emppayrolltaxcategory]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create a Emppayrolltaxcategory record (port of EmppayrolltaxcategoryController POST /)
 *     tags: [Emppayrolltaxcategory]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/Emppayrolltaxcategory' } } } }
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/emppayrolltaxcategory/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a Emppayrolltaxcategory record by id (port of EmppayrolltaxcategoryController GET /{id})
 *     tags: [Emppayrolltaxcategory]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update a Emppayrolltaxcategory record, fields in the body are copied (port of EmppayrolltaxcategoryController PUT /{id})
 *     tags: [Emppayrolltaxcategory]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a Emppayrolltaxcategory record (port of EmppayrolltaxcategoryController DELETE /{id})
 *     tags: [Emppayrolltaxcategory]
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
 * /api/emppayrolltaxcategory:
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
 * /api/emppayrolltaxcategory/{id}:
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
