// routes/businessAnalystRoutes.js
const express = require('express');
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require('../controllers/businessAnalystController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/businessanalysts";

/**
 * @swagger
 * tags:
 *   name: BusinessAnalysts
 *   description: Business Analyst management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     BusinessAnalyst:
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
 * /api/businessanalysts/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all business analysts
 *     tags: [BusinessAnalysts]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of business analysts
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/BusinessAnalyst'
 *       500:
 *         description: Server error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/'), fusionAuth, controller.getAllBusinessAnalysts);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/businessanalysts/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a business analyst by ID
 *     tags: [BusinessAnalysts]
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
 *         description: Business analyst found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BusinessAnalyst'
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/:id'), fusionAuth, controller.getBusinessAnalystById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/businessanalysts/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new business analyst
 *     tags: [BusinessAnalysts]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/BusinessAnalyst'
 *     responses:
 *       201:
 *         description: Business analyst created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BusinessAnalyst'
 *       400:
 *         description: Validation error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/'), fusionAuth, controller.createBusinessAnalyst);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/businessanalysts/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a business analyst
 *     tags: [BusinessAnalysts]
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
 *             $ref: '#/components/schemas/BusinessAnalyst'
 *     responses:
 *       200:
 *         description: Business analyst updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BusinessAnalyst'
 *       400:
 *         description: Validation error
 *       404:
 *         description: Not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure('/:id'), fusionAuth, controller.updateBusinessAnalyst);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /api/businessanalysts/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a business analyst
 *     tags: [BusinessAnalysts]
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
 *         description: Business analyst deleted
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/:id'), fusionAuth, controller.deleteBusinessAnalyst);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
