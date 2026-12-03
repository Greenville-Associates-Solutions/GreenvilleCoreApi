const express = require("express");
const router = express.Router();
const controller = require("../controllers/scopeController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/scopes";

/**
 * @swagger
 * components:
 *   schemas:
 *     Scope:
 *       type: object
 *       properties:
 *         name: { type: string }
 *         description: { type: string }
 *         url: { type: string }
 *         projectId: { type: string }
 *         customerId: { type: string }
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
 * /scopes/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all scopes of work
 *     tags: [Scopes]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of scopes
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, controller.getScopes);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /scopes/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new scope of work
 *     tags: [Scopes]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Scope'
 *     responses:
 *       201:
 *         description: Scope created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, controller.createScope);
credentialHint(router, GROUP, "POST", "/");

module.exports = router;
