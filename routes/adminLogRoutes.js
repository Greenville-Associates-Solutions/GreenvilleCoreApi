const express = require('express');
const router = express.Router();
const { numberParam } = require("../middleware/validateParams");
router.param("id", numberParam);
const controller = require('../controllers/adminLogController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/adminlogs";

/**
 * @swagger
 * components:
 *   schemas:
 *     AdminLog:
 *       type: object
 *       required:
 *         - description
 *         - mongoid
 *       properties:
 *         id:
 *           type: integer
 *         userid:
 *           type: string
 *         date:
 *           type: string
 *           format: date-time
 *         description:
 *           type: string
 *         mongoid:
 *           type: string
 *         acknowledged:
 *           type: string
 *         techid:
 *           type: integer
 *         managerescid:
 *           type: integer
 *         threatlevel:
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
 * tags:
 *   name: AdminLog
 *   description: API for managing admin logs
 */

/**
 * @swagger
 * /api/adminlogs/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all admin logs
 *     tags: [AdminLog]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of admin logs
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/'), fusionAuth, controller.getAllAdminLogs);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/adminlogs/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get an admin log by numeric ID
 *     tags: [AdminLog]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Admin log found
 *       404:
 *         description: Admin log not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/:id'), fusionAuth, controller.getAdminLogById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/adminlogs/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new admin log
 *     tags: [AdminLog]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AdminLog'
 *     responses:
 *       201:
 *         description: Admin log created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/'), fusionAuth, controller.createAdminLog);
credentialHint(router, GROUP, "POST", "/");


// -----------------------------------------------------
// NEW MONGOID-BASED ROUTES
// -----------------------------------------------------

/**
 * @swagger
 * /api/adminlogs/mongo/{mongoid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all admin logs by mongoid
 *     tags: [AdminLog]
 *     parameters:
 *       - in: path
 *         name: mongoid
 *         schema:
 *           type: string
 *         required: true
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Admin logs found
 *       404:
 *         description: No logs found for this mongoid
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/mongo/:mongoid'), fusionAuth, controller.getAdminLogsByMongoId);
credentialHint(router, GROUP, "GET", "/mongo/:mongoid");

/**
 * @swagger
 * /api/adminlogs/mongo/one/{mongoid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a single admin log by mongoid
 *     tags: [AdminLog]
 *     parameters:
 *       - in: path
 *         name: mongoid
 *         schema:
 *           type: string
 *         required: true
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Admin log found
 *       404:
 *         description: Admin log not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/mongo/one/:mongoid'), fusionAuth, controller.getAdminLogByMongoId);
credentialHint(router, GROUP, "GET", "/mongo/one/:mongoid");

/**
 * @swagger
 * /api/adminlogs/mongo/{mongoid}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update an admin log by mongoid
 *     tags: [AdminLog]
 *     parameters:
 *       - in: path
 *         name: mongoid
 *         schema:
 *           type: string
 *         required: true
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AdminLog'
 *     responses:
 *       200:
 *         description: Admin log updated
 *       404:
 *         description: Admin log not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure('/mongo/:mongoid'), fusionAuth, controller.updateAdminLogByMongoId);
credentialHint(router, GROUP, "PUT", "/mongo/:mongoid");

/**
 * @swagger
 * /api/adminlogs/mongo/{mongoid}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete an admin log by mongoid
 *     tags: [AdminLog]
 *     parameters:
 *       - in: path
 *         name: mongoid
 *         schema:
 *           type: string
 *         required: true
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Admin log deleted
 *       404:
 *         description: Admin log not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/mongo/:mongoid'), fusionAuth, controller.deleteAdminLogByMongoId);
credentialHint(router, GROUP, "DELETE", "/mongo/:mongoid");


module.exports = router;
