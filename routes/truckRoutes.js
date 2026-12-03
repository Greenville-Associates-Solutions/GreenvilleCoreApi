const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require("../controllers/truckController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/trucks";

/**
 * @openapi
 * tags:
 *   name: Trucks
 *   description: Fleet service trucks assigned to Installers and Installer Managers
 */

/**
 * @openapi
 * components:
 *   schemas:
 *     Truck:
 *       type: object
 *       required:
 *         - manufacturer
 *         - description
 *         - serialnumber
 *       properties:
 *         id:
 *           type: string
 *         manufacturer:
 *           type: string
 *         description:
 *           type: string
 *         serialnumber:
 *           type: string
 *         assignedto:
 *           type: object
 *           properties:
 *             refModel:
 *               type: string
 *               description: Installer or InstallerManager
 *             refId:
 *               type: string
 *         buid:
 *           type: string
 *           description: Business Unit ID
 *         ouid:
 *           type: string
 *           description: Organization Unit ID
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
 * /api/trucks/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all trucks
 *     tags: [Trucks]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of trucks
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, controller.getAllTrucks);
credentialHint(router, GROUP, "GET", "/");

/**
 * @openapi
 * /api/trucks/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a truck by ID
 *     tags: [Trucks]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, controller.getTruckById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @openapi
 * /api/trucks/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new truck
 *     tags: [Trucks]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, controller.createTruck);
credentialHint(router, GROUP, "POST", "/");

/**
 * @openapi
 * /api/trucks/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a truck
 *     tags: [Trucks]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, controller.updateTruck);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @openapi
 * /api/trucks/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a truck
 *     tags: [Trucks]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, controller.deleteTruck);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
