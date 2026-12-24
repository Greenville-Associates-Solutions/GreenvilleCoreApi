// Gem/routes/gwordpressgrid.controller.js — port of WordPressGridController, "/WordPressGrid" ([Route("[controller]")]).
const express = require("express");
const router = express.Router();
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/gwordpressgrid.controller");

const GROUP = "/WordPressGrid";

/**
 * @swagger
 * /WordPressGrid/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Fan a grid post out to every internal WordPress web server node (port of WordPressGridController POST /{apiusername}/{apipassword}/{token})
 *     tags: [WordPressGrid]
 *     parameters:
 *       - { in: path, name: apiusername, required: true, schema: { type: string } }
 *       - { in: path, name: apipassword, required: true, schema: { type: string } }
 *       - { in: path, name: token, required: true, schema: { type: string } }
 *       - { in: query, name: gridNumber, required: true, schema: { type: integer } }
 *       - { in: query, name: textMessage, required: true, schema: { type: string } }
 *       - { in: query, name: mediaUrl, required: true, schema: { type: string } }
 *     responses: { 200: { description: OK }, 400: { description: Bad request }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 */
router.post(secure("/"), fusionAuth, controller.submitGridData);
credentialHint(router, GROUP, "POST", "/");

module.exports = router;

/**
 * @swagger
 * /WordPressGrid:
 *   post:
 *     summary: "POST credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
