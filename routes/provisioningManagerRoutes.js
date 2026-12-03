// routes/provisioningManagerRoutes.js
const express = require('express');
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require('../controllers/provisioningManagerController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/provisioningmanagers";

/**
 * @swagger
 * tags:
 *   name: ProvisioningManagers
 *   description: Provisioning Manager management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     ProvisioningManager:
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
 *         phone:
 *           type: string
 *         cell:
 *           type: string
 *         region:
 *           type: string
 *         bu:
 *           type: string
 *         specialitytype:
 *           type: string
 *         hiredate:
 *           type: string
 *           format: date
 *         status:
 *           type: string
 *           enum: [active, suspended, terminated, leave]
 *         defaultbranch:
 *           type: string
 *         defaultbranchid:
 *           type: string
 *         provisionerlist:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Provisioner'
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
 * /api/provisioningmanagers/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all provisioning managers
 *     tags: [ProvisioningManagers]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/'), fusionAuth, controller.getAllProvisioningManagers);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/provisioningmanagers/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a provisioning manager by ID
 *     tags: [ProvisioningManagers]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/:id'), fusionAuth, controller.getProvisioningManagerById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/provisioningmanagers/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new provisioning manager
 *     tags: [ProvisioningManagers]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/'), fusionAuth, controller.createProvisioningManager);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/provisioningmanagers/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a provisioning manager
 *     tags: [ProvisioningManagers]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure('/:id'), fusionAuth, controller.updateProvisioningManager);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /api/provisioningmanagers/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a provisioning manager
 *     tags: [ProvisioningManagers]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/:id'), fusionAuth, controller.deleteProvisioningManager);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
