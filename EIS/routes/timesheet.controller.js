// EIS/routes/timesheet.controller.js — port of TimesheetController's MapTimesheetEndpoints, "/api/timesheet".
const express = require("express");
const router = express.Router();
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/timesheet.controller");

const GROUP = "/api/timesheet";

/**
 * @swagger
 * components:
 *   schemas:
 *     Timesheet:
 *       type: object
 *       properties:
 *         id: { type: integer }
 *         timesheetId: { type: integer, nullable: true }
 *         employeeId: { type: integer, nullable: true }
 *         identityId: { type: string, nullable: true }
 *         mondayHours: { type: integer, nullable: true }
 *         mondayDescription: { type: string, nullable: true }
 *         tuesdayHours: { type: integer, nullable: true }
 *         tuesdayDescription: { type: string, nullable: true }
 *         wednesdayHours: { type: integer, nullable: true }
 *         wednesdayDescription: { type: string, nullable: true }
 *         thursdayHours: { type: integer, nullable: true }
 *         thursdayDescription: { type: string, nullable: true }
 *         fridayHours: { type: integer, nullable: true }
 *         fridayDescription: { type: string, nullable: true }
 *         saturdayHours: { type: integer, nullable: true }
 *         saturdayDescription: { type: string, nullable: true }
 *         sundayHours: { type: integer, nullable: true }
 *         sundayDescription: { type: string, nullable: true }
 *         totalHours: { type: integer, nullable: true }
 *         totalComments: { type: string, nullable: true }
 *         weekStartDate: { type: string, format: date-time, nullable: true }
 *         createdAt: { type: string, format: date-time, nullable: true }
 * /api/timesheet/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all Timesheet records (port of TimesheetController GET /)
 *     tags: [Timesheet]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create a Timesheet record (port of TimesheetController POST /)
 *     tags: [Timesheet]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/Timesheet' } } } }
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/timesheet/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a Timesheet record by id (port of TimesheetController GET /{id})
 *     tags: [Timesheet]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update a Timesheet record, fields in the body are copied (port of TimesheetController PUT /{id})
 *     tags: [Timesheet]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a Timesheet record (port of TimesheetController DELETE /{id})
 *     tags: [Timesheet]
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
 * /api/timesheet:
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
 * /api/timesheet/{id}:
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
