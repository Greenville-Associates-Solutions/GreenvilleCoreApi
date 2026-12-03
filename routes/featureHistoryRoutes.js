const express = require('express');
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require('../controllers/featureHistoryController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/featurehistory";

/**
 * @swagger
 * components:
 *   schemas:
 *     FeatureHistory:
 *       type: object
 *       required:
 *         - userId
 *         - featureId
 *         - featureName
 *       properties:
 *         _id:
 *           type: string
 *         userId:
 *           type: string
 *           description: Mongo user ID
 *         featureId:
 *           type: string
 *           description: Unique feature identifier
 *         featureName:
 *           type: string
 *           description: Friendly name for charts
 *         useCount:
 *           type: number
 *         lastUsed:
 *           type: string
 *           format: date-time
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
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
 * /api/featurehistory/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create or increment a feature usage record
 *     tags: [FeatureHistory]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/FeatureHistory'
 *     responses:
 *       201:
 *         description: Created or updated
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/'), fusionAuth, controller.createOrIncrement);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/featurehistory/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all feature history records
 *     tags: [FeatureHistory]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of feature usage records
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/'), fusionAuth, controller.getAll);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/featurehistory/user/{userId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all feature history records for a specific user
 *     tags: [FeatureHistory]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: User feature history list
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/user/:userId'), fusionAuth, controller.getByUser);
credentialHint(router, GROUP, "GET", "/user/:userId");

/**
 * @swagger
 * /api/featurehistory/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a single feature history record by ID
 *     tags: [FeatureHistory]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Single feature history record
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/:id'), fusionAuth, controller.getById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/featurehistory/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a feature history record by ID
 *     tags: [FeatureHistory]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Deleted
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/:id'), fusionAuth, controller.deleteById);
credentialHint(router, GROUP, "DELETE", "/:id");

/**
 * @swagger
 * /api/featurehistory/user/{userId}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete all feature history records for a specific user
 *     tags: [FeatureHistory]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: All user feature history deleted
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/user/:userId'), fusionAuth, controller.deleteByUser);
credentialHint(router, GROUP, "DELETE", "/user/:userId");

module.exports = router;
