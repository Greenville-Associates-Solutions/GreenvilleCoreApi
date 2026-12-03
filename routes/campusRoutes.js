const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require("../controllers/campusController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/campuses";

/**
 * @openapi
 * components:
 *   schemas:
 *     Campus:
 *       type: object
 *       required:
 *         - campusid
 *       properties:
 *         _id:
 *           type: string
 *           description: MongoDB ObjectId
 *
 *         campusid:
 *           type: string
 *           description: Secondary key for the campus
 *
 *         companyid:
 *           type: string
 *         university:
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
 *
 *         phone:
 *           type: string
 *         fax:
 *           type: string
 *         email:
 *           type: string
 *
 *         administrationBuildingId:
 *           type: string
 *           description: buildingid of the administration building
 *
 *         logourl:
 *           type: string
 *           format: uri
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
 * /api/campuses/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all campuses
 *     tags:
 *       - Campuses
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of campuses
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *
 *   post:
 *     summary: Create a new campus
 *     tags:
 *       - Campuses
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Campus'
 *     responses:
 *       201:
 *         description: Campus created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */

/**
 * @openapi
 * /api/campuses/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a campus by ID
 *     tags:
 *       - Campuses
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
 *         description: Campus found
 *       404:
 *         description: Campus not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *
 *   put:
 *     summary: Update a campus
 *     tags:
 *       - Campuses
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
 *             $ref: '#/components/schemas/Campus'
 *     responses:
 *       200:
 *         description: Campus updated
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *
 *   delete:
 *     summary: Delete a campus
 *     tags:
 *       - Campuses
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
 *         description: Campus deleted
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */

router.get(secure("/"), fusionAuth, controller.getCampuses);
credentialHint(router, GROUP, "GET", "/");
router.post(secure("/"), fusionAuth, controller.createCampus);
credentialHint(router, GROUP, "POST", "/");
router.get(secure("/:id"), fusionAuth, controller.getCampusById);
credentialHint(router, GROUP, "GET", "/:id");
router.put(secure("/:id"), fusionAuth, controller.updateCampus);
credentialHint(router, GROUP, "PUT", "/:id");
router.delete(secure("/:id"), fusionAuth, controller.deleteCampus);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
