// EIS/routes/employeepayrate.controller.js — port of EmployeepayrateController's MapEmployeepayrateEndpoints, "/api/employeepayrate".
const express = require("express");
const router = express.Router();
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/employeepayrate.controller");

const GROUP = "/api/employeepayrate";

/**
 * @swagger
 * components:
 *   schemas:
 *     Employeepayrate:
 *       type: object
 *       properties:
 *         id: { type: integer }
 *         payrateid: { type: integer, nullable: true }
 *         employeeid: { type: string, nullable: true }
 *         payFrequency: { type: string, nullable: true }
 *         baseAutoPay: { type: string, nullable: true }
 *         defaultHours: { type: integer, nullable: true }
 *         currentAnnualSalary: { type: integer, nullable: true }
 *         rateCode: { type: string, nullable: true }
 *         rateAmount: { type: integer, nullable: true }
 *         ratePer: { type: string, nullable: true }
 *         rateSalary: { type: integer, nullable: true }
 *         rateStartDate: { type: string, format: date-time, nullable: true }
 *         rateEndDate: { type: string, format: date-time, nullable: true }
 *         department: { type: string, nullable: true }
 *         jobCode: { type: string, nullable: true }
 *         payGrade: { type: string, nullable: true }
 *         shift: { type: string, nullable: true }
 *         otherAllocations: { type: string, nullable: true }
 *         bu: { type: string, nullable: true }
 *         instanceid: { type: string, nullable: true }
 * /api/employeepayrate/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all Employeepayrate records (port of EmployeepayrateController GET /)
 *     tags: [Employeepayrate]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create a Employeepayrate record (port of EmployeepayrateController POST /)
 *     tags: [Employeepayrate]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/Employeepayrate' } } } }
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/employeepayrate/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a Employeepayrate record by id (port of EmployeepayrateController GET /{id})
 *     tags: [Employeepayrate]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update a Employeepayrate record, fields in the body are copied (port of EmployeepayrateController PUT /{id})
 *     tags: [Employeepayrate]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a Employeepayrate record (port of EmployeepayrateController DELETE /{id})
 *     tags: [Employeepayrate]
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
 * /api/employeepayrate:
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
 * /api/employeepayrate/{id}:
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
