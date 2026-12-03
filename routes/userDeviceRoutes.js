const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
router.param("userId", objectIdParam);
const controller = require("../controllers/userDeviceController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/userdevice";

/**
 * @swagger
 * components:
 *   schemas:
 *     UserDevice:
 *       type: object
 *       required:
 *         - userId
 *       properties:
 *         _id:
 *           type: string
 *         userId:
 *           type: string
 *           description: MongoDB ObjectId of the user who owns the device
 *         deviceserialnumber:
 *           type: string
 *         deviceIMEI1:
 *           type: string
 *         deviceIMEI2:
 *           type: string
 *         devicemodel:
 *           type: string
 *         devicetype:
 *           type: string
 *         deviceosversion:
 *           type: string
 *         devicecarrier:
 *           type: string
 *         deviceCLLP:
 *           type: string
 *         ownedByUser:
 *           type: boolean
 *         corporateAssetTag:
 *           type: string
 *         active:
 *           type: boolean
 *         nickname:
 *           type: string
 *         lastSeenLocationId:
 *           type: string
 *         lastSeenTimestamp:
 *           type: string
 *         supportsGPS:
 *           type: boolean
 *         supportsCellular:
 *           type: boolean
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
 * /api/userdevice/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new device
 *     tags: [UserDevice]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserDevice'
 *     responses:
 *       201:
 *         description: Created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, controller.createDevice);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/userdevice/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all devices
 *     tags: [UserDevice]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of devices
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, controller.getAllDevices);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/userdevice/user/{userId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all devices for a specific user
 *     tags: [UserDevice]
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
 *         description: Devices for the user
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/user/:userId"), fusionAuth, controller.getDevicesByUser);
credentialHint(router, GROUP, "GET", "/user/:userId");

/**
 * @swagger
 * /api/userdevice/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a device by ID
 *     tags: [UserDevice]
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
 *         description: Device record
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, controller.getDeviceById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/userdevice/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a device
 *     tags: [UserDevice]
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
 *             $ref: '#/components/schemas/UserDevice'
 *     responses:
 *       200:
 *         description: Updated device
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, controller.updateDevice);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /api/userdevice/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a device
 *     tags: [UserDevice]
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
 *         description: Deleted device
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, controller.deleteDevice);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
