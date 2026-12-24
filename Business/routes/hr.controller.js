// Business/routes/hr.controller.js — port of HRController's MapHREndpoints, "/api/hr".
const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../../middleware/validateParams");
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/hr.controller");

router.param("id", objectIdParam);
const GROUP = "/api/hr";

/**
 * @swagger
 * components:
 *   schemas:
 *     EmployeeHR:
 *       type: object
 *       properties:
 *         _id: { type: string }
 *         employeeId: { type: string }
 *         username: { type: string }
 *         socialSecurityNo: { type: string, nullable: true }
 *         salary: { type: number, nullable: true }
 *         totalStockOptions: { type: integer, nullable: true }
 * /api/hr/diagnostic/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Health check (port of HRController GET /diagnostic)
 *     tags: [HR]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 503: { description: Degraded }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/hr/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all EmployeeHR records - UNREDACTED, no field-level security port exists yet (port of HRController GET /)
 *     tags: [HR]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Stub create (port of HRController POST /)
 *     tags: [HR]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/hr/user/{employeeUsername}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get an EmployeeHR record by username - UNREDACTED (port of HRController GET /user/{employeeUsername})
 *     tags: [HR]
 *     parameters: [{ in: path, name: employeeUsername, required: true, schema: { type: string } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/hr/table/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all employees, ordered by lastname/firstname (port of HRController GET /table)
 *     tags: [HR]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/hr/table/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get an employee by id (port of HRController GET /table/{id})
 *     tags: [HR]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/hr/whoami/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Database identity check; returns nulls - no Mongo equivalent of SQL Server's CURRENT_USER (port of HRController GET /whoami)
 *     tags: [HR]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/hr/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Stub update (port of HRController PUT /{id})
 *     tags: [HR]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 */
router.get(secure("/diagnostic"), fusionAuth, controller.diagnostic);
credentialHint(router, GROUP, "GET", "/diagnostic");
router.get(secure("/"), fusionAuth, controller.getAll);
credentialHint(router, GROUP, "GET", "/");
router.post(secure("/"), fusionAuth, controller.create);
credentialHint(router, GROUP, "POST", "/");
router.get(secure("/user/:employeeUsername"), fusionAuth, controller.getByUsername);
credentialHint(router, GROUP, "GET", "/user/:employeeUsername");
router.get(secure("/table"), fusionAuth, controller.getTable);
credentialHint(router, GROUP, "GET", "/table");
router.get(secure("/table/:id"), fusionAuth, controller.getTableById);
credentialHint(router, GROUP, "GET", "/table/:id");
router.get(secure("/whoami"), fusionAuth, controller.whoami);
credentialHint(router, GROUP, "GET", "/whoami");
router.put(secure("/:id"), fusionAuth, controller.update);
credentialHint(router, GROUP, "PUT", "/:id");

module.exports = router;

/**
 * @swagger
 * /api/hr/diagnostic:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/hr:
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
 * /api/hr/user/{employeeUsername}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - in: path
 *         name: employeeUsername
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/hr/table:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/hr/table/{id}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - $ref: '#/components/parameters/MongoId'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/hr/whoami:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/hr/{id}:
 *   put:
 *     summary: "PUT credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - $ref: '#/components/parameters/MongoId'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
