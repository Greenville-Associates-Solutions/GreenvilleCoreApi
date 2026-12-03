const express = require('express');
const router = express.Router();
const { objectIdParam, numberParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
router.param("buildingId", numberParam);
const controller = require('../controllers/buildingHistoryController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/building-history";

// Debug to verify controller loaded correctly
console.log("BuildingHistoryController loaded:", controller);

/**
 * @swagger
 * components:
 *   schemas:
 *     BuildingHistory:
 *       type: object
 *       required:
 *         - userId
 *         - latitude
 *         - longitude
 *       properties:
 *         buildingId:
 *           type: number
 *         buildingName:
 *           type: string
 *         description: 
 *           type: String
 *         userId:
 *           type: string
 *         userName:
 *           type: string
 *         timestamp:
 *           type: number
 *         latitude:
 *           type: number
 *         longitude:
 *           type: number
 *         syncDate:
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
 * /api/building-history/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new building history entry
 *     tags: [BuildingHistory]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/'), fusionAuth, controller.createBuildingHistory);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/building-history/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all building history entries
 *     tags: [BuildingHistory]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/'), fusionAuth, controller.getAllBuildingHistory);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/building-history/building/{buildingId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get building history by buildingId
 *     tags: [BuildingHistory]
 *     parameters:
 *       - in: path
 *         name: buildingId
 *         required: true
 *         schema:
 *           type: number
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/building/:buildingId'), fusionAuth, controller.getHistoryByBuildingId);
credentialHint(router, GROUP, "GET", "/building/:buildingId");

/**
 * @swagger
 * /api/building-history/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a building history entry
 *     tags: [BuildingHistory]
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
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/:id'), fusionAuth, controller.deleteBuildingHistory);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
