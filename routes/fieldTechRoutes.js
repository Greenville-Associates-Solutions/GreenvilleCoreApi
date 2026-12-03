// routes/fieldTechRoutes.js
const express = require('express');
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require('../controllers/fieldTechController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/fieldtechs";

/**
 * @swagger
 * tags:
 *   name: FieldTechs
 *   description: Field Technician management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     FieldTech:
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
 *         btn:
 *           type: string
 *         managerid:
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
 * /api/fieldtechs/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all field techs
 *     tags: [FieldTechs]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of field techs
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/FieldTech'
 *       500:
 *         description: Server error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/'), fusionAuth, controller.getAllFieldTechs);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/fieldtechs/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a field tech by ID
 *     tags: [FieldTechs]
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
 *         description: Field tech found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/FieldTech'
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/:id'), fusionAuth, controller.getFieldTechById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/fieldtechs/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new field tech
 *     tags: [FieldTechs]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/FieldTech'
 *     responses:
 *       201:
 *         description: Field tech created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/FieldTech'
 *       400:
 *         description: Validation error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/'), fusionAuth, controller.createFieldTech);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/fieldtechs/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a field tech
 *     tags: [FieldTechs]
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
 *             $ref: '#/components/schemas/FieldTech'
 *     responses:
 *       200:
 *         description: Field tech updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/FieldTech'
 *       400:
 *         description: Validation error
 *       404:
 *         description: Not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure('/:id'), fusionAuth, controller.updateFieldTech);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /api/fieldtechs/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a field tech
 *     tags: [FieldTechs]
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
 *         description: Field tech deleted
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/:id'), fusionAuth, controller.deleteFieldTech);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
