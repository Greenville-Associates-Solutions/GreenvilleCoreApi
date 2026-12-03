// routes/fieldTechManagerRoutes.js
const express = require('express');
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require('../controllers/fieldTechManagerController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/fieldtechmanagers";

/**
 * @swagger
 * tags:
 *   name: FieldTechManagers
 *   description: Field Technician Manager management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     FieldTechManager:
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
 *         techlist:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/FieldTech'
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
 * /api/fieldtechmanagers/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all field tech managers
 *     tags: [FieldTechManagers]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of field tech managers
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/FieldTechManager'
 *       500:
 *         description: Server error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/'), fusionAuth, controller.getAllFieldTechManagers);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/fieldtechmanagers/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a field tech manager by ID
 *     tags: [FieldTechManagers]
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
 *         description: Field tech manager found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/FieldTechManager'
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/:id'), fusionAuth, controller.getFieldTechManagerById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/fieldtechmanagers/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new field tech manager
 *     tags: [FieldTechManagers]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/FieldTechManager'
 *     responses:
 *       201:
 *         description: Field tech manager created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/FieldTechManager'
 *       400:
 *         description: Validation error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/'), fusionAuth, controller.createFieldTechManager);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/fieldtechmanagers/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a field tech manager
 *     tags: [FieldTechManagers]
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
 *             $ref: '#/components/schemas/FieldTechManager'
 *     responses:
 *       200:
 *         description: Field tech manager updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/FieldTechManager'
 *       400:
 *         description: Validation error
 *       404:
 *         description: Not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure('/:id'), fusionAuth, controller.updateFieldTechManager);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /api/fieldtechmanagers/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a field tech manager
 *     tags: [FieldTechManagers]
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
 *         description: Field tech manager deleted
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/:id'), fusionAuth, controller.deleteFieldTechManager);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
