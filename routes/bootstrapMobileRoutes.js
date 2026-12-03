/**
 * @openapi
 * components:
 *   schemas:
 *     BootstrapMobile:
 *       type: object
 *       properties:
 *         loginServer1:
 *           type: string
 *         loginServer2:
 *           type: string
 *         loginServer3:
 *           type: string
 *
 *         serviceaccount:
 *           type: string
 *         servicepasswdencrypted:
 *           type: string
 *         wordpresspostaccount:
 *           type: string
 *         wordpresspostpassword:
 *           type: string
 *
 *         registrationServer1:
 *           type: string
 *         registrationServer2:
 *           type: string
 *         registrationServer3:
 *           type: string
 *
 *         loginCipherOffset:
 *           type: string
 *         restCipherOffset:
 *           type: string
 *         cipherDefaultAlgorithm:
 *           type: string
 *
 *         defaultDomainName:
 *           type: string
 *         dnsServers:
 *           type: array
 *           items:
 *             type: string
 *
 *         instanceId:
 *           type: string
 *         instanceName:
 *           type: string
 *         customerName:
 *           type: string
 *         customerId:
 *           type: string
 *         region:
 *           type: string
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
 *
 * /api/bootstrapmobile/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get the BootstrapMobile configuration
 *     tags:
 *       - BootstrapMobile
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Returns the BootstrapMobile configuration
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BootstrapMobile'
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *
 *   put:
 *     summary: Update the BootstrapMobile configuration
 *     tags:
 *       - BootstrapMobile
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/BootstrapMobile'
 *     responses:
 *       200:
 *         description: Updated configuration
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BootstrapMobile'
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *
 * /api/bootstrapmobile/seed/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Seed default test configuration for luna.capitoltechnology.net
 *     tags:
 *       - BootstrapMobile
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Seeded configuration
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 record:
 *                   $ref: '#/components/schemas/BootstrapMobile'
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */

const express = require("express");
const {
  getBootstrapConfig,
  updateBootstrapConfig,
  seedBootstrapConfig
} = require("../controllers/BootstrapMobileController.js");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/bootstrapmobile";

const router = express.Router();

router.get(secure("/"), fusionAuth, getBootstrapConfig);
credentialHint(router, GROUP, "GET", "/");
router.put(secure("/"), fusionAuth, updateBootstrapConfig);
credentialHint(router, GROUP, "PUT", "/");
router.post(secure("/seed"), fusionAuth, seedBootstrapConfig);
credentialHint(router, GROUP, "POST", "/seed");

module.exports = router;
