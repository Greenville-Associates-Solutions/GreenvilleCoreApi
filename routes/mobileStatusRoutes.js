// routes/mobileStatusRoutes.js
const express = require("express");
const router = express.Router();
const { getMobileStatus } = require("../controllers/mobileStatusController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/mobilestatus";

/**
 * @swagger
 * tags:
 *   name: MobileStatus
 *   description: Mobile app configuration and versioning
 */

/**
 * @swagger
 * /api/mobilestatus/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get the latest mobile app status
 *     tags: [MobileStatus]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Latest mobile configuration
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 sequenceGuid:
 *                   type: string
 *                   example: "c1e4b0b2-6f3d-4a2a-9f3c-8c2d1e8f4a77"
 *                 latestVersion:
 *                   type: string
 *                   example: "2.4.1"
 *                 lastUpdate:
 *                   type: string
 *                   example: "2026-06-21"
 *                 googlePlayUrl:
 *                   type: string
 *                 appleStoreUrl:
 *                   type: string
 *                 snapStoreCommand:
 *                   type: string
 *                   example: "snap install gli.velocity.linux"
 *                 config01:
 *                   type: string
 *                 config02:
 *                   type: string
 *                 config03:
 *                   type: string
 *                 config04:
 *                   type: string
 *                 config05:
 *                   type: string
 *                 config06:
 *                   type: string
 *                 config07:
 *                   type: string
 *                 config08:
 *                   type: string
 *                 config09:
 *                   type: string
 *                 config10:
 *                   type: string
 *       404:
 *         description: No mobile status found
 *       500:
 *         description: Server error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, getMobileStatus);
credentialHint(router, GROUP, "GET", "/");

module.exports = router;
