const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const parkController = require("../controllers/parkController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/parks";

/**
 * @swagger
 * components:
 *   schemas:
 *     Park:
 *       type: object
 *       required:
 *         - parkId
 *         - name
 *       properties:
 *         parkId:
 *           type: number
 *         name:
 *           type: string
 *         address:
 *           type: string
 *         phone:
 *           type: string
 *         region:
 *           type: string
 *         trailLengthMiles:
 *           type: number
 *         difficulty:
 *           type: string
 *         description:
 *           type: string
 *         dayPassPriceUsd:
 *           type: number
 *         longitude:
 *           type: number
 *         latitude:
 *           type: number
 *         trailmapurl:
 *           type: string
 *         parklogourl:
 *           type: string
 *         state:
 *           type: string
 *         pic1url:
 *           type: string
 *         pic2url:
 *           type: string
 *         pic3url:
 *           type: string
 *         pic4url:
 *           type: string
 *         pic5url:
 *           type: string
 *         pic6url:
 *           type: string
 *         pic7url:
 *           type: string
 *         pic8url:
 *           type: string
 *         pic9url:
 *           type: string
 *         isnationalpark:
 *           type: string
 *         isstatepark:
 *           type: string
 *         hqbranchid:
 *           type: string
 *         mountainbikes:
 *           type: number
 *         camping:
 *           type: number
 *         rafting:
 *           type: number
 *         canoeing:
 *           type: number
 *         frisbee:
 *           type: number
 *         iscanadian:
 *           type: number
 *         ismexican:
 *           type: number
 *         motocross:
 *           type: number
 *         cabins:
 *           type: number
 *         tents:
 *           type: number
 *         skiing:
 *           type: number
 *         Installation:
 *           type: number
 *         Maintenance:
 *           type: number
 *         Operations:
 *           type: number
 *         Commerce:
 *           type: number
 *         Social:
 *           type: number
 *         Marketing:
 *           type: number
 *         Metadata:
 *           type: number
 *         averageRating:
 *           type: number
 *         id:
 *           type: string
 *         reviews:
 *           type: string
 *         childPrice:
 *           type: number
 *         adultPrice:
 *           type: number
 *         maxvisitors:
 *           type: number
 *         currentvisitors:
 *           type: number
 *         currentvisitorschildren:
 *           type: number
 *         currentvisitorsadults:
 *           type: number
 *         maxcampsites:
 *           type: number
 *         currentcampsites:
 *           type: number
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
 * tags:
 *   name: Parks
 *   description: Parks API
 */

/**
 * @swagger
 * /parks/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Parks]
 *     summary: Get all parks
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of parks
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: "#/components/schemas/Park"
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, parkController.getParks);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /parks/{apiusername}/{apipassword}/{token}:
 *   post:
 *     tags: [Parks]
 *     summary: Create a new park
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/Park"
 *     responses:
 *       201:
 *         description: Park created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, parkController.createPark);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /parks/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Parks]
 *     summary: Get a park by ID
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
 *         description: Park found
 *       404:
 *         description: Park not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, parkController.getParkById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /parks/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     tags: [Parks]
 *     summary: Update a park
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
 *             $ref: "#/components/schemas/Park"
 *     responses:
 *       200:
 *         description: Park updated
 *       404:
 *         description: Park not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, parkController.updatePark);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /parks/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     tags: [Parks]
 *     summary: Delete a park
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
 *         description: Park deleted
 *       404:
 *         description: Park not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, parkController.deletePark);
credentialHint(router, GROUP, "DELETE", "/:id");

/**
 * @swagger
 * /parks/state/{state}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Parks]
 *     summary: Get parks by state
 *     parameters:
 *       - in: path
 *         name: state
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Parks in the state
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/state/:state"), fusionAuth, parkController.getParksByState);
credentialHint(router, GROUP, "GET", "/state/:state");

module.exports = router;

