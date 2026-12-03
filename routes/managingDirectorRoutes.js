// routes/managingDirectorRoutes.js
const express = require('express');
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require('../controllers/managingDirectorController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/managingdirectors";

/**
 * @swagger
 * tags:
 *   name: ManagingDirectors
 *   description: Executive-level directors who manage Directors and Business Directors
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     ManagingDirector:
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
 *         specialitytype:
 *           type: string
 *         hiredate:
 *           type: string
 *           format: date
 *         status:
 *           type: string
 *           enum: [active, suspended, terminated, leave]
 *         directorlist:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Director'
 *         businessdirectorlist:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/BusinessDirector'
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
 * /api/managingdirectors/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all managing directors
 *     tags: [ManagingDirectors]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/'), fusionAuth, controller.getAllManagingDirectors);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/managingdirectors/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a managing director by ID
 *     tags: [ManagingDirectors]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/:id'), fusionAuth, controller.getManagingDirectorById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/managingdirectors/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new managing director
 *     tags: [ManagingDirectors]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/'), fusionAuth, controller.createManagingDirector);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/managingdirectors/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a managing director
 *     tags: [ManagingDirectors]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure('/:id'), fusionAuth, controller.updateManagingDirector);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /api/managingdirectors/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a managing director
 *     tags: [ManagingDirectors]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/:id'), fusionAuth, controller.deleteManagingDirector);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
