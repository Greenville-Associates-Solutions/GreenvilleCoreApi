const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require("../controllers/buildingController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/buildings";

/**
 * @openapi
 * components:
 *   schemas:
 *     Building:
 *       type: object
 *       required:
 *         - buildingid
 *         - primaryLatitude
 *         - primaryLongitude
 *         - campusname
 *         - campusid
 *         - buildingname
 *         - description
 *       properties:
 *         _id:
 *           type: string
 *           description: MongoDB ObjectId
 *
 *         buildingid:
 *           type: string
 *
 *         primaryLatitude:
 *           type: number
 *         primaryLongitude:
 *           type: number
 *
 *         geofenceid:
 *           type: string
 *
 *         geolat1:
 *           type: number
 *         geolong1:
 *           type: number
 *
 *         geolat2:
 *           type: number
 *         geolong2:
 *           type: number
 *
 *         geolat3:
 *           type: number
 *         geolong3:
 *           type: number
 *
 *         geolat4:
 *           type: number
 *         geolong4:
 *           type: number
 *
 *         geolat5:
 *           type: number
 *         geolong5:
 *           type: number
 *
 *         buildingPhoto:
 *           type: string
 *           format: byte
 *           description: Base64‑encoded image blob of the building front
 *
 *         pic1:
 *           type: string
 *           format: uri
 *         pic2:
 *           type: string
 *           format: uri
 *         pic3:
 *           type: string
 *           format: uri
 *         pic4:
 *           type: string
 *           format: uri
 *         pic5:
 *           type: string
 *           format: uri
 *
 *         campusname:
 *           type: string
 *         campusid:
 *           type: string
 *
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
 * @openapi
 * /api/buildings/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all buildings
 *     tags:
 *       - Buildings
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of buildings
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *
 *   post:
 *     summary: Create a new building
 *     tags:
 *       - Buildings
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Building'
 *     responses:
 *       201:
 *         description: Building created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */

/**
 * @openapi
 * /api/buildings/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a building by ID
 *     tags:
 *       - Buildings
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
 *         description: Building found
 *       404:
 *         description: Building not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *
 *   put:
 *     summary: Update a building
 *     tags:
 *       - Buildings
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
 *             $ref: '#/components/schemas/Building'
 *     responses:
 *       200:
 *         description: Building updated
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *
 *   delete:
 *     summary: Delete a building
 *     tags:
 *       - Buildings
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
 *         description: Building deleted
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */

router.get(secure("/"), fusionAuth, controller.getBuildings);
credentialHint(router, GROUP, "GET", "/");
router.post(secure("/"), fusionAuth, controller.createBuilding);
credentialHint(router, GROUP, "POST", "/");
router.get(secure("/:id"), fusionAuth, controller.getBuildingById);
credentialHint(router, GROUP, "GET", "/:id");
router.put(secure("/:id"), fusionAuth, controller.updateBuilding);
credentialHint(router, GROUP, "PUT", "/:id");
router.delete(secure("/:id"), fusionAuth, controller.deleteBuilding);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
