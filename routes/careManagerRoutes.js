// routes/careManagerRoutes.js
const express = require('express');
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require('../controllers/careManagerController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/caremanagers";

/**
 * @swagger
 * tags:
 *   name: CareManagers
 *   description: Customer Care Manager management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     CareManager:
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
 *         analystlist:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/CareAnalyst'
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
 * /api/caremanagers/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all care managers
 *     tags: [CareManagers]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of care managers
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/CareManager'
 *       500:
 *         description: Server error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/'), fusionAuth, controller.getAllCareManagers);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/caremanagers/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a care manager by ID
 *     tags: [CareManagers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Care manager found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CareManager'
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/:id'), fusionAuth, controller.getCareManagerById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/caremanagers/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new care manager
 *     tags: [CareManagers]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CareManager'
 *     responses:
 *       201:
 *         description: Care manager created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CareManager'
 *       400:
 *         description: Validation error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/'), fusionAuth, controller.createCareManager);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/caremanagers/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a care manager
 *     tags: [CareManagers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CareManager'
 *     responses:
 *       200:
 *         description: Care manager updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CareManager'
 *       400:
 *         description: Validation error
 *       404:
 *         description: Not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure('/:id'), fusionAuth, controller.updateCareManager);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /api/caremanagers/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a care manager
 *     tags: [CareManagers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Care manager deleted
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/:id'), fusionAuth, controller.deleteCareManager);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
