const express = require('express');
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require('../controllers/releaseController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/releases";

/**
 * @swagger
 * components:
 *   schemas:
 *     Release:
 *       type: object
 *       required:
 *         - vendor
 *         - majorCodeBase
 *         - majorCodeDescription
 *         - minorCodeVariant
 *         - minorCodeDescription
 *         - releaseDate
 *         - updates
 *       properties:
 *         vendor:
 *           type: string
 *           example: "Cisco"
 *         majorCodeBase:
 *           type: string
 *           example: "10"
 *         majorCodeDescription:
 *           type: string
 *           example: "Major platform update"
 *         minorCodeVariant:
 *           type: string
 *           example: "10.2"
 *         minorCodeDescription:
 *           type: string
 *           example: "Security patch"
 *         releaseDate:
 *           type: string
 *           format: date
 *           example: "2024-01-15"
 *         updates:
 *           type: object
 *           example:
 *             fixes:
 *               - "Patched CVE-2024-1234"
 *             features:
 *               - "Added new API endpoint"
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
 * tags:
 *   name: Releases
 *   description: Software release management
 */

/**
 * @swagger
 * /api/releases/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all releases
 *     tags: [Releases]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of releases
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Release'
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *
 *   post:
 *     summary: Create a new release
 *     tags: [Releases]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Release'
 *     responses:
 *       201:
 *         description: Release created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/'), fusionAuth, controller.getReleases);
credentialHint(router, GROUP, "GET", "/");
router.post(secure('/'), fusionAuth, controller.createRelease);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/releases/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a release by ID
 *     tags: [Releases]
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
 *         description: Release found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Release'
 *       404:
 *         description: Release not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *
 *   put:
 *     summary: Update a release
 *     tags: [Releases]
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
 *             $ref: '#/components/schemas/Release'
 *     responses:
 *       200:
 *         description: Release updated
 *       404:
 *         description: Release not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *
 *   delete:
 *     summary: Delete a release
 *     tags: [Releases]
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
 *         description: Release deleted
 *       404:
 *         description: Release not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/:id'), fusionAuth, controller.getReleaseById);
credentialHint(router, GROUP, "GET", "/:id");
router.put(secure('/:id'), fusionAuth, controller.updateRelease);
credentialHint(router, GROUP, "PUT", "/:id");
router.delete(secure('/:id'), fusionAuth, controller.deleteRelease);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
