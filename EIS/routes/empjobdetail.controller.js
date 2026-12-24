// EIS/routes/empjobdetail.controller.js — port of EmpjobdetailController's MapEmpjobdetailEndpoints, "/api/empjobdetail".
const express = require("express");
const router = express.Router();
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/empjobdetail.controller");

const GROUP = "/api/empjobdetail";

/**
 * @swagger
 * components:
 *   schemas:
 *     Empjobdetail:
 *       type: object
 *       properties:
 *         id: { type: integer }
 *         empid: { type: string, nullable: true }
 *         bu: { type: string, nullable: true }
 *         siteid: { type: integer, nullable: true }
 *         department: { type: string, nullable: true }
 *         pay: { type: integer, nullable: true }
 *         payGroup: { type: string, nullable: true }
 *         clockBadgeNumber: { type: string, nullable: true }
 *         tipped: { type: boolean, nullable: true }
 *         position: { type: string, nullable: true }
 *         jobTitle: { type: string, nullable: true }
 *         positionCode: { type: string, nullable: true }
 *         jobCode: { type: string, nullable: true }
 *         supervisor: { type: string, nullable: true }
 *         eEOClass: { type: string, nullable: true }
 *         workComp: { type: string, nullable: true }
 *         unionAffiliation: { type: string, nullable: true }
 *         applicationDate: { type: string, format: date-time, nullable: true }
 * /api/empjobdetail/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all Empjobdetail records (port of EmpjobdetailController GET /)
 *     tags: [Empjobdetail]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create a Empjobdetail record (port of EmpjobdetailController POST /)
 *     tags: [Empjobdetail]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/Empjobdetail' } } } }
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/empjobdetail/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a Empjobdetail record by id (port of EmpjobdetailController GET /{id})
 *     tags: [Empjobdetail]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update a Empjobdetail record, fields in the body are copied (port of EmpjobdetailController PUT /{id})
 *     tags: [Empjobdetail]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a Empjobdetail record (port of EmpjobdetailController DELETE /{id})
 *     tags: [Empjobdetail]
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
 * /api/empjobdetail:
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
 * /api/empjobdetail/{id}:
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
