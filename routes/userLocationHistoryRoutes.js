const express = require('express');
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require('../controllers/userLocationHistoryController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/userlocation";

/**
 * @swagger
 * components:
 *   schemas:
 *     UserLocationHistory:
 *       type: object
 *       required:
 *         - userId
 *         - latitude
 *         - longitude
 *       properties:
 *         _id:
 *           type: string
 *         campusId:
 *           type: number
 *         buildingId:
 *           type: number
 *         buildingName:
 *           type: string
 *         userId:
 *           type: string
 *         userName:
 *           type: string
 *         userStatus:
 *           type: string
 *         timestamp:
 *           type: string
 *         deviceserialnumber:
 *           type: string
 *         deviceIMEI1:
 *           type: string
 *         deviceIMEI2:
 *           type: string
 *         devicemodel:
 *           type: string
 *         deviceosversion:
 *           type: string
 *         devicetype:
 *           type: string
 *         devicecarrier:
 *           type: string
 *         deviceCLLP:
 *           type: string
 *         instance:
 *           type: string
 *         region:
 *           type: string
 *         collectorid:
 *           type: string
 *         latitude:
 *           type: number
 *         longitude:
 *           type: number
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
 * /api/userlocation/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new user location history entry
 *     tags: [UserLocationHistory]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserLocationHistory'
 *     responses:
 *       201:
 *         description: Created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/'), fusionAuth, controller.createLocation);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/userlocation/user/{userId}/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new user location entry for a specific user
 *     tags: [UserLocationHistory]
 *     parameters:
 *       - in: path
 *         name: userId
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
 *             $ref: '#/components/schemas/UserLocationHistory'
 *     responses:
 *       201:
 *         description: Created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/user/:userId'), fusionAuth, controller.createLocationByUserId);
credentialHint(router, GROUP, "POST", "/user/:userId");

/**
 * @swagger
 * /api/userlocation/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all user location history entries
 *     tags: [UserLocationHistory]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of entries
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/'), fusionAuth, controller.getAllLocations);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/userlocation/user/{userId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all location history entries for a specific user
 *     tags: [UserLocationHistory]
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
 *         description: User history list
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/user/:userId'), fusionAuth, controller.getLocationsByUser);
credentialHint(router, GROUP, "GET", "/user/:userId");

/**
 * @swagger
 * /api/userlocation/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a single location history entry by MongoDB _id
 *     tags: [UserLocationHistory]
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
 *         description: Single entry
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/:id'), fusionAuth, controller.getLocationById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/userlocation/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a location history entry by MongoDB _id
 *     tags: [UserLocationHistory]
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
router.delete(secure('/:id'), fusionAuth, controller.deleteLocation);
credentialHint(router, GROUP, "DELETE", "/:id");

/**
 * @swagger
 * /api/userlocation/user/{userId}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete all location history entries for a specific user
 *     tags: [UserLocationHistory]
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
 *         description: All user entries deleted
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/user/:userId'), fusionAuth, controller.deleteByUserId);
credentialHint(router, GROUP, "DELETE", "/user/:userId");

/* ---------------------------------------------------------
   NEW GET ENDPOINTS
--------------------------------------------------------- */

/**
 * @swagger
 * /api/userlocation/imei/{imei}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all location history entries by IMEI number
 *     tags: [UserLocationHistory]
 *     parameters:
 *       - in: path
 *         name: imei
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Entries matching IMEI
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/imei/:imei'), fusionAuth, controller.getLocationsByIMEI);
credentialHint(router, GROUP, "GET", "/imei/:imei");

/**
 * @swagger
 * /api/userlocation/serial/{serial}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all location history entries by device serial number
 *     tags: [UserLocationHistory]
 *     parameters:
 *       - in: path
 *         name: serial
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Entries matching serial number
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/serial/:serial'), fusionAuth, controller.getLocationsBySerial);
credentialHint(router, GROUP, "GET", "/serial/:serial");

/**
 * @swagger
 * /api/userlocation/cllp/{cllp}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all location history entries by CLLP address
 *     tags: [UserLocationHistory]
 *     parameters:
 *       - in: path
 *         name: cllp
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Entries matching CLLP address
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/cllp/:cllp'), fusionAuth, controller.getLocationsByCLLP);
credentialHint(router, GROUP, "GET", "/cllp/:cllp");

module.exports = router;

