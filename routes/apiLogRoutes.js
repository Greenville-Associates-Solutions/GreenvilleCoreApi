const express = require('express');
const router = express.Router();
const { numberParam } = require("../middleware/validateParams");
router.param("id", numberParam);
const controller = require('../controllers/apiLogController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/apilogs";

/**
 * @swagger
 * components:
 *   schemas:
 *     ApiLog:
 *       type: object
 *       required:
 *         - id
 *         - apiname
 *         - apinumber
 *         - eptype
 *         - hashid
 *       properties:
 *         id:
 *           type: integer
 *         apiname:
 *           type: string
 *         apinumber:
 *           type: string
 *         eptype:
 *           type: string
 *         hashid:
 *           type: integer
 *         parameterlist:
 *           type: string
 *         apiresult:
 *           type: string
 *         description:
 *           type: string
 *         InsertDate:
 *           type: string
 *           format: date-time
 *           description: Set once when the record is created
 *         LastUpdateDate:
 *           type: string
 *           format: date-time
 *           description: Refreshed on every update
 *         SoftDeleteDate:
 *           type: string
 *           format: date-time
 *           nullable: true
 *           description: Null until the record is soft-deleted
 */

/**
 * @swagger
 * /api/apilogs/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all API logs
 *     tags: [ApiLog]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/'), fusionAuth, controller.getAllLogs);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/apilogs/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a log by ID
 *     tags: [ApiLog]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/:id'), fusionAuth, controller.getLogById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/apilogs/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new API log
 *     tags: [ApiLog]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/'), fusionAuth, controller.createLog);
credentialHint(router, GROUP, "POST", "/");

module.exports = router;
