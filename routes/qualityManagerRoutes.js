// routes/qualityManagerRoutes.js
const express = require('express');
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require('../controllers/qualityManagerController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/qualitymanagers";

/**
 * @swagger
 * tags:
 *   name: QualityManagers
 *   description: Quality Manager management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     QualityManager:
 *       type: object
 *       required:
 *         - fullname
 *         - username
 *       properties:
 *         id:
 *           type: string
 *         fullname:
 *           type: string
 *         username:
 *           type: string
 *         firstname:
 *           type: string
 *         address1:
 *           type: string
 *         address2:
 *           type: string
 *         city:
 *           type: string
 *         state:
 *           type: string
 *         zip:
 *           type: string
 *         phone:
 *           type: string
 *         cell:
 *           type: string
 *         region:
 *           type: string
 *         bu:
 *           type: string
 *         specialitytype:
 *           type: string
 *         hiredate:
 *           type: string
 *           format: date
 *         status:
 *           type: string
 *           enum: [active, suspended, terminated, leave]
 *         defaultbranch:
 *           type: string
 *         defaultbranchid:
 *           type: string
 *         analystlist:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/QualityAnalyst'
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
 * /api/qualitymanagers/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all quality managers
 *     tags: [QualityManagers]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/'), fusionAuth, controller.getAllQualityManagers);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/qualitymanagers/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a quality manager by ID
 *     tags: [QualityManagers]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/:id'), fusionAuth, controller.getQualityManagerById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/qualitymanagers/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new quality manager
 *     tags: [QualityManagers]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/'), fusionAuth, controller.createQualityManager);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/qualitymanagers/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a quality manager
 *     tags: [QualityManagers]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure('/:id'), fusionAuth, controller.updateQualityManager);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /api/qualitymanagers/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a quality manager
 *     tags: [QualityManagers]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/:id'), fusionAuth, controller.deleteQualityManager);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
