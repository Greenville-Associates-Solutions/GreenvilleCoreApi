// routes/installerManagerRoutes.js
const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require("../controllers/installerManagerController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/installermanagers";

/**
 * @swagger
 * tags:
 *   name: InstallerManagers
 *   description: API for managing installer managers
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     InstallerManager:
 *       type: object
 *       required:
 *         - fullname
 *         - username
 *       properties:
 *         id:
 *           type: string
 *           description: Auto-generated ID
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
 *           description: BusinessUnit ObjectId
 *         ouid:
 *           type: string
 *           description: OrganizationUnit ObjectId
 *         installerlist:
 *           type: array
 *           items:
 *             type: string
 *             description: Installer ObjectId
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
 *       example:
 *         fullname: John Doe
 *         username: jdoe
 *         firstname: John
 *         phone: "555-1234"
 *         cell: "555-5678"
 *         region: Southeast
 *         hiredate: 2024-01-15
 *         status: active
 *         assignedtruck: 65a1b2c3d4e5f6a7b8c9d0e1
 *         buid: 65a1b2c3d4e5f6a7b8c9d0e2
 *         ouid: 65a1b2c3d4e5f6a7b8c9d0e3
 *         installerlist:
 *           - 65a1b2c3d4e5f6a7b8c9d0e4
 */

/**
 * @swagger
 * /api/installermanagers/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all installer managers
 *     tags: [InstallerManagers]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of installer managers
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/InstallerManager'
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, controller.getAllInstallerManagers);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/installermanagers/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get installer manager by ID
 *     tags: [InstallerManagers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: InstallerManager ID
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Installer manager found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/InstallerManager'
 *       404:
 *         description: Not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, controller.getInstallerManagerById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/installermanagers/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new installer manager
 *     tags: [InstallerManagers]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/InstallerManager'
 *     responses:
 *       201:
 *         description: Installer manager created
 *       400:
 *         description: Validation error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, controller.createInstallerManager);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/installermanagers/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update an installer manager
 *     tags: [InstallerManagers]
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
 *             $ref: '#/components/schemas/InstallerManager'
 *     responses:
 *       200:
 *         description: Installer manager updated
 *       404:
 *         description: Not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, controller.updateInstallerManager);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /api/installermanagers/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete an installer manager
 *     tags: [InstallerManagers]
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
 *         description: Installer manager deleted
 *       404:
 *         description: Not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, controller.deleteInstallerManager);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
