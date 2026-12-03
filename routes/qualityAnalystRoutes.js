// routes/qualityAnalystRoutes.js
const express = require('express');
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require('../controllers/qualityAnalystController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/qualityanalysts";

/**
 * @swagger
 * tags:
 *   name: QualityAnalysts
 *   description: Quality Analyst management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     QualityAnalyst:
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
 *         btn:
 *           type: string
 *         managerid:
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
 * /api/qualityanalysts/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all quality analysts
 *     tags: [QualityAnalysts]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/'), fusionAuth, controller.getAllQualityAnalysts);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/qualityanalysts/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a quality analyst by ID
 *     tags: [QualityAnalysts]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/:id'), fusionAuth, controller.getQualityAnalystById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/qualityanalysts/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new quality analyst
 *     tags: [QualityAnalysts]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/'), fusionAuth, controller.createQualityAnalyst);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/qualityanalysts/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a quality analyst
 *     tags: [QualityAnalysts]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure('/:id'), fusionAuth, controller.updateQualityAnalyst);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /api/qualityanalysts/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a quality analyst
 *     tags: [QualityAnalysts]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/:id'), fusionAuth, controller.deleteQualityAnalyst);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
