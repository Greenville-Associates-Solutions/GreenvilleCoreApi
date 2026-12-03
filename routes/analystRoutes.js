// routes/analystRoutes.js

const express = require('express');
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const AnalystController = require('../controllers/AnalystController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/analysts";

/**
 * @swagger
 * tags:
 *   name: Analysts
 *   description: Analyst management endpoints
 */

/**
 * @swagger
 * /api/analysts/analystId/{analystId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get analyst by analystId (business ID)
 *     tags: [Analysts]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/analystId/:analystId'), fusionAuth, AnalystController.getByAnalystId);
credentialHint(router, GROUP, "GET", "/analystId/:analystId");

/**
 * @swagger
 * /api/analysts/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get analyst by MongoDB _id
 *     tags: [Analysts]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/:id'), fusionAuth, AnalystController.getOne);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/analysts/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all analysts
 *     tags: [Analysts]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/'), fusionAuth, AnalystController.getAll);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/analysts/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new analyst
 *     tags: [Analysts]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/'), fusionAuth, AnalystController.create);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/analysts/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update an analyst
 *     tags: [Analysts]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure('/:id'), fusionAuth, AnalystController.update);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /api/analysts/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete an analyst
 *     tags: [Analysts]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/:id'), fusionAuth, AnalystController.remove);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
