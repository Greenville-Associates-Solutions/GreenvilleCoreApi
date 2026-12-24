// EIS/routes/hrinterview.controller.js — port of HRInterviewController's MapHRInterviewEndpoints, "/api/hrinterview".
const express = require("express");
const router = express.Router();
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/hrinterview.controller");

const GROUP = "/api/hrinterview";

/**
 * @swagger
 * components:
 *   schemas:
 *     HRInterview:
 *       type: object
 *       properties:
 *         id: { type: integer }
 *         interviewID: { type: integer, nullable: true }
 *         applicationID: { type: integer, nullable: true }
 *         manager1ReviewEmployeeID: { type: integer, nullable: true }
 *         manager2ReviewEmployeeID: { type: integer, nullable: true }
 *         interviewNotes: { type: string, nullable: true }
 *         secondInterviewRequired: { type: boolean, nullable: true }
 *         firstInterviewDate: { type: string, format: date-time, nullable: true }
 *         firstRescheduledDate: { type: string, format: date-time, nullable: true }
 *         firstRescheduledApprovedDate: { type: string, format: date-time, nullable: true }
 *         secondInterviewDate: { type: string, format: date-time, nullable: true }
 *         noShowNoCall: { type: boolean, nullable: true }
 *         setForOnboarding: { type: boolean, nullable: true }
 *         onboardingID: { type: integer, nullable: true }
 *         fullname: { type: string, nullable: true }
 * /api/hrinterview/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all HRInterview records (port of HRInterviewController GET /)
 *     tags: [HRInterview]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create a HRInterview record (port of HRInterviewController POST /)
 *     tags: [HRInterview]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/HRInterview' } } } }
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/hrinterview/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a HRInterview record by id (port of HRInterviewController GET /{id})
 *     tags: [HRInterview]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update a HRInterview record, fields in the body are copied (port of HRInterviewController PUT /{id})
 *     tags: [HRInterview]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a HRInterview record (port of HRInterviewController DELETE /{id})
 *     tags: [HRInterview]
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
 * /api/hrinterview:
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
 * /api/hrinterview/{id}:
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
