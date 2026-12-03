const express = require('express');
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require('../controllers/musicHistoryController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/musichistory";

/**
 * @swagger
 * components:
 *   schemas:
 *     MusicHistory:
 *       type: object
 *       required:
 *         - userid
 *         - instanceid
 *         - title
 *         - artist
 *       properties:
 *         _id:
 *           type: string
 *         userid:
 *           type: string
 *           description: Mongo user ID
 *         instanceid:
 *           type: string
 *           description: Unique song instance ID
 *         title:
 *           type: string
 *         artist:
 *           type: string
 *         album:
 *           type: string
 *         year:
 *           type: number
 *         genre:
 *           type: string
 *         cover:
 *           type: string
 *         youtube:
 *           type: string
 *         playCount:
 *           type: number
 *         rating:
 *           type: number
 *           minimum: 0
 *           maximum: 5
 *         lastPlayed:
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
 * /api/musichistory/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create or increment a music history record
 *     tags: [MusicHistory]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/MusicHistory'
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
 * /api/musichistory/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all music history records
 *     tags: [MusicHistory]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of music history records
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/'), fusionAuth, controller.getAll);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/musichistory/user/{userid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all music history records for a specific user
 *     tags: [MusicHistory]
 *     parameters:
 *       - in: path
 *         name: userid
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: User music history list
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/user/:userid'), fusionAuth, controller.getByUser);
credentialHint(router, GROUP, "GET", "/user/:userid");

/**
 * @swagger
 * /api/musichistory/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a single music history record by ID
 *     tags: [MusicHistory]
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
 *         description: Single music history record
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/:id'), fusionAuth, controller.getById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/musichistory/{id}/rating/{apiusername}/{apipassword}/{token}:
 *   patch:
 *     summary: Update rating for a music history record
 *     tags: [MusicHistory]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               rating:
 *                 type: number
 *                 minimum: 0
 *                 maximum: 5
 *     responses:
 *       200:
 *         description: Rating updated
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.patch(secure('/:id/rating'), fusionAuth, controller.updateRating);
credentialHint(router, GROUP, "PATCH", "/:id/rating");

/**
 * @swagger
 * /api/musichistory/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a music history record by ID
 *     tags: [MusicHistory]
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
 * /api/musichistory/user/{userid}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete all music history records for a specific user
 *     tags: [MusicHistory]
 *     parameters:
 *       - in: path
 *         name: userid
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: All user music history deleted
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/user/:userid'), fusionAuth, controller.deleteByUser);
credentialHint(router, GROUP, "DELETE", "/user/:userid");

module.exports = router;
