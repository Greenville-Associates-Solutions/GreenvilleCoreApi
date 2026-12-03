// routes/businessDirectorRoutes.js
const express = require('express');
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require('../controllers/businessDirectorController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/businessdirectors";

/**
 * @swagger
 * tags:
 *   name: BusinessDirectors
 *   description: Business Director management
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     BusinessDirector:
 *       type: object
 *       required:
 *         - fullname
 *         - username
 *         - buid
 *         - buname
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
 *         buid:
 *           type: string
 *           description: Business Unit ID
 *         buname:
 *           type: string
 *           description: Business Unit name
 *         region:
 *           type: string
 *         specialitytype:
 *           type: string
 *         hiredate:
 *           type: string
 *           format: date
 *         status:
 *           type: string
 *           enum: [active, suspended, terminated, leave]
 *           default: active
 *         analystlist:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/BusinessAnalyst'
 *         managerid:
 *           type: string
 *           description: ManagingDirector ObjectId this director reports to
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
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
 * /api/businessdirectors/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all business directors
 *     tags: [BusinessDirectors]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of business directors
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/BusinessDirector'
 *       500:
 *         description: Server error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/'), fusionAuth, controller.getAllBusinessDirectors);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/businessdirectors/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a business director by ID
 *     tags: [BusinessDirectors]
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
 *         description: Business director found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BusinessDirector'
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/:id'), fusionAuth, controller.getBusinessDirectorById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/businessdirectors/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new business director
 *     tags: [BusinessDirectors]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/BusinessDirector'
 *     responses:
 *       201:
 *         description: Business director created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BusinessDirector'
 *       400:
 *         description: Validation error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/'), fusionAuth, controller.createBusinessDirector);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/businessdirectors/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a business director
 *     tags: [BusinessDirectors]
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
 *             $ref: '#/components/schemas/BusinessDirector'
 *     responses:
 *       200:
 *         description: Business director updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BusinessDirector'
 *       400:
 *         description: Validation error
 *       404:
 *         description: Not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure('/:id'), fusionAuth, controller.updateBusinessDirector);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /api/businessdirectors/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a business director
 *     tags: [BusinessDirectors]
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
 *         description: Business director deleted
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/:id'), fusionAuth, controller.deleteBusinessDirector);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
