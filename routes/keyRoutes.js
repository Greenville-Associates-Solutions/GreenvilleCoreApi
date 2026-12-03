const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("sessionId", objectIdParam);
router.param("id", objectIdParam);
const keyController = require("../controllers/keyController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/keyserver";

/**
 * @swagger
 * tags:
 *   - name: PKI Keys
 *     description: PKI server key management for user sessions
 */

/**
 * @swagger
 * /api/keyserver/session-keys/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Issue a new key for a user session
 *     tags: [PKI Keys]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               sessionId:
 *                 type: string
 *               alias:
 *                 type: string
 *               keyType:
 *                 type: string
 *                 enum: [rsa, ec, ed25519, aes, 3des, des]
 *               keySize:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Key issued successfully
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/session-keys"), fusionAuth, keyController.issueSessionKey);
credentialHint(router, GROUP, "POST", "/session-keys");

/**
 * @swagger
 * /api/keyserver/session-keys/{sessionId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all public keys for a user session
 *     tags: [PKI Keys]
 *     parameters:
 *       - in: path
 *         name: sessionId
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of keys for the session
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/session-keys/:sessionId"), fusionAuth, keyController.getSessionKeys);
credentialHint(router, GROUP, "GET", "/session-keys/:sessionId");

/**
 * @swagger
 * /api/keyserver/keys/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a key by ID
 *     tags: [PKI Keys]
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
 *       204:
 *         description: Key deleted successfully
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/keys/:id"), fusionAuth, keyController.deleteKey);
credentialHint(router, GROUP, "DELETE", "/keys/:id");

module.exports = router;
