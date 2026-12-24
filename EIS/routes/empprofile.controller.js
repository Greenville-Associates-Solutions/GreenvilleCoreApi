// EIS/routes/empprofile.controller.js — port of EmpprofileController's MapEmpprofileEndpoints, "/api/empprofile".
const express = require("express");
const router = express.Router();
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/empprofile.controller");

const GROUP = "/api/empprofile";

/**
 * @swagger
 * components:
 *   schemas:
 *     Empprofile:
 *       type: object
 *       properties:
 *         id: { type: integer }
 *         employeeid: { type: string, nullable: true }
 *         firstName: { type: string, nullable: true }
 *         middleName: { type: string, nullable: true }
 *         lastName: { type: string, nullable: true }
 *         salutation: { type: string, nullable: true }
 *         nickname: { type: string, nullable: true }
 *         priorLastName: { type: string, nullable: true }
 *         suffix: { type: string, nullable: true }
 *         sSN: { type: string, nullable: true }
 *         birthDate: { type: string, format: date-time, nullable: true }
 *         gender: { type: string, nullable: true }
 *         ethnicity: { type: string, nullable: true }
 *         maritalStatus: { type: string, nullable: true }
 *         disabilityStatus: { type: string, nullable: true }
 *         veteranStatus: { type: string, nullable: true }
 *         employeeStatus: { type: string, nullable: true }
 *         hireDate: { type: string, format: date-time, nullable: true }
 *         rehireDate: { type: string, format: date-time, nullable: true }
 *         termDate: { type: string, format: date-time, nullable: true }
 *         adjustedSeniorityDate: { type: string, format: date-time, nullable: true }
 *         lengthOfService: { type: integer, nullable: true }
 *         address1: { type: string, nullable: true }
 *         address2: { type: string, nullable: true }
 *         city: { type: string, nullable: true }
 *         state: { type: string, nullable: true }
 *         zip: { type: string, nullable: true }
 *         county: { type: string, nullable: true }
 *         country: { type: string, nullable: true }
 *         homePhone: { type: string, nullable: true }
 *         workPhone: { type: string, nullable: true }
 *         workPhoneExt: { type: string, nullable: true }
 *         cellPhone: { type: string, nullable: true }
 *         workEmail: { type: string, nullable: true }
 *         personalEmail: { type: string, nullable: true }
 *         employmentType: { type: string, nullable: true }
 *         bu: { type: string, nullable: true }
 *         instanceid: { type: integer, nullable: true }
 *         payrollcompid: { type: string, nullable: true }
 *         payroll_subcompid: { type: string, nullable: true }
 * /api/empprofile/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all Empprofile records (port of EmpprofileController GET /)
 *     tags: [Empprofile]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create a Empprofile record (port of EmpprofileController POST /)
 *     tags: [Empprofile]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/Empprofile' } } } }
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/empprofile/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a Empprofile record by id (port of EmpprofileController GET /{id})
 *     tags: [Empprofile]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update a Empprofile record, fields in the body are copied (port of EmpprofileController PUT /{id})
 *     tags: [Empprofile]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a Empprofile record (port of EmpprofileController DELETE /{id})
 *     tags: [Empprofile]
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
 * /api/empprofile:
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
 * /api/empprofile/{id}:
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
