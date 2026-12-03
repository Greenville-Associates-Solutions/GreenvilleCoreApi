const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require("../controllers/installerController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/installers";

/**
 * @openapi
 * tags:
 *   name: Installers
 *   description: Installers assigned to fleet trucks and Installer Managers
 */

/**
 * @openapi
 * components:
 *   schemas:
 *     Installer:
 *       type: object
 *       required:
 *         - fullname
 *         - username
 *       properties:
 *         id:
 *           type: string
 *         fullname:
 *           type: string
 *         username:
 *           type: string
 *         firstname:
 *           type: string
 *         phone:
 *           type: string
 *         cell:
 *           type: string
 *         region:
 *           type: string
 *         hiredate:
 *           type: string
 *           format: date
 *         status:
 *           type: string
 *           enum: [active, suspended, terminated, leave]
 *         assignedtruck:
 *           type: string
 *           description: Truck ObjectId
 *         buid:
 *           type: string
 *         ouid:
 *           type: string
 *         managerid:
 *           type: string
 *           description: Installer Manager ID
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
 * /api/installers/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all installers
 *     tags: [Installers]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, controller.getAllInstallers);
credentialHint(router, GROUP, "GET", "/");

/**
 * @openapi
 * /api/installers/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get an installer by ID
 *     tags: [Installers]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, controller.getInstallerById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @openapi
 * /api/installers/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new installer
 *     tags: [Installers]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, controller.createInstaller);
credentialHint(router, GROUP, "POST", "/");

/**
 * @openapi
 * /api/installers/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update an installer
 *     tags: [Installers]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, controller.updateInstaller);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @openapi
 * /api/installers/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete an installer
 *     tags: [Installers]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, controller.deleteInstaller);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
