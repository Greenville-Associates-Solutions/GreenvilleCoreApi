const express = require('express');
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require('../controllers/beaconController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/beacons";

/**
 * @swagger
 * tags:
 *   name: Beacons
 *   description: Aruba Bluetooth Beacon Management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Beacon:
 *       type: object
 *       required:
 *         - serialNumber
 *         - macAddress
 *         - buildingId
 *         - floor
 *         - room
 *       properties:
 *         id:
 *           type: string
 *         serialNumber:
 *           type: string
 *         macAddress:
 *           type: string
 *         buildingId:
 *           type: string
 *         floor:
 *           type: string
 *         room:
 *           type: string
 *         description:
 *           type: string
 *         instance:
 *           type: string
 *         region:
 *           type: string
 *         beaconType:
 *           type: string
 *           enum: [Aruba, iBeacon, Eddystone]
 *         installDate:
 *           type: string
 *           format: date
 *         lastSeen:
 *           type: string
 *           format: date
 *         batteryLevel:
 *           type: number
 *         status:
 *           type: string
 *           enum: [active, inactive, maintenance, retired]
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
 * /api/beacons/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all beacons
 *     tags: [Beacons]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of beacons
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Beacon'
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/'), fusionAuth, controller.getBeacons);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/beacons/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a beacon by ID
 *     tags: [Beacons]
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
 *         description: Beacon found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Beacon'
 *       404:
 *         description: Beacon not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/:id'), fusionAuth, controller.getBeaconById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/beacons/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new beacon
 *     tags: [Beacons]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Beacon'
 *     responses:
 *       201:
 *         description: Beacon created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/'), fusionAuth, controller.createBeacon);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/beacons/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a beacon
 *     tags: [Beacons]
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
 *             $ref: '#/components/schemas/Beacon'
 *     responses:
 *       200:
 *         description: Beacon updated
 *       404:
 *         description: Beacon not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure('/:id'), fusionAuth, controller.updateBeacon);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /api/beacons/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a beacon
 *     tags: [Beacons]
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
 *         description: Beacon deleted
 *       404:
 *         description: Beacon not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/:id'), fusionAuth, controller.deleteBeacon);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
