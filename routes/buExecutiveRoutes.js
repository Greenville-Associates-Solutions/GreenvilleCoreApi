// routes/buExecutiveRoutes.js
const express = require('express');
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require('../controllers/buExecutiveController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/buexecutives";

/**
 * @swagger
 * tags:
 *   name: BUExecutives
 *   description: Business Unit Executives (Band hierarchy)
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     BUExecutive:
 *       type: object
 *       required:
 *         - fullname
 *         - username
 *         - title
 *         - band
 *         - buid
 *         - buname
 *         - orgunitid
 *         - orgunitname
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
 *         title:
 *           type: string
 *           enum:
 *             - President
 *             - VicePresident
 *             - ExecutiveVicePresident
 *             - Partner
 *             - ManagingPartner
 *             - Other
 *         band:
 *           type: number
 *           default: 1
 *           description: Band level (1 = top)
 *         buid:
 *           type: string
 *         buname:
 *           type: string
 *         orgunitid:
 *           type: string
 *         orgunitname:
 *           type: string
 *         directreports:
 *           type: array
 *           items:
 *             type: object
 *             required:
 *               - refModel
 *               - refId
 *             properties:
 *               refModel:
 *                 type: string
 *                 description: BUExecutive, Director, or ManagingDirector
 *               refId:
 *                 type: string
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
 * /api/buexecutives/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all BU executives
 *     tags: [BUExecutives]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of BU executives
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/BUExecutive'
 *       500:
 *         description: Server error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/'), fusionAuth, controller.getAllBUExecutives);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/buexecutives/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a BU executive by ID
 *     tags: [BUExecutives]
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
 *         description: BU executive found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BUExecutive'
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/:id'), fusionAuth, controller.getBUExecutiveById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/buexecutives/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new BU executive
 *     tags: [BUExecutives]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/BUExecutive'
 *     responses:
 *       201:
 *         description: BU executive created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BUExecutive'
 *       400:
 *         description: Validation error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/'), fusionAuth, controller.createBUExecutive);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/buexecutives/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a BU executive
 *     tags: [BUExecutives]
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
 *             $ref: '#/components/schemas/BUExecutive'
 *     responses:
 *       200:
 *         description: BU executive updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BUExecutive'
 *       400:
 *         description: Validation error
 *       404:
 *         description: Not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure('/:id'), fusionAuth, controller.updateBUExecutive);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /api/buexecutives/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a BU executive
 *     tags: [BUExecutives]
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
 *         description: BU executive deleted
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/:id'), fusionAuth, controller.deleteBUExecutive);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
