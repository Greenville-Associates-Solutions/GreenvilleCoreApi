const express = require("express");
const router = express.Router();
const NorthboundController = require("../controllers/northboundController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
// Mounted at "/" in server.js, so the group path is empty and the route itself carries the full "/northbound" segment.
const GROUP = "";

/**
 * @swagger
 * tags:
 *   name: Northbound
 *   description: Aggregated API returning products, parks, and reviews
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     NorthboundResponse:
 *       type: object
 *       properties:
 *         products:
 *           type: array
 *           items:
 *             type: object
 *         parks:
 *           type: array
 *           items:
 *             type: object
 *         parkReviews:
 *           type: array
 *           items:
 *             type: object
 *         productReviews:
 *           type: array
 *           items:
 *             type: object
 *       example:
 *         products:
 *           - name: "Tent"
 *             price: 99
 *             parkId: 101
 *         parks:
 *           - parkId: 101
 *             name: "Yellowstone"
 *             state: "WY"
 *         parkReviews:
 *           - uid: "user123"
 *             parkId: 101
 *             rating: 5
 *             review: "Amazing park!"
 *         productReviews:
 *           - uid: "user456"
 *             productId: "65f1a9c2e4b8c1a9d3f1b123"
 *             rating: 4
 *             review: "Great product"
 */

/**
 * @swagger
 * /northbound/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all products, parks, park reviews, and product reviews
 *     tags: [Northbound]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Aggregated northbound data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 Northbound:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/NorthboundResponse'
 *       500:
 *         description: Server error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/northbound"), fusionAuth, NorthboundController.getNorthbound);
credentialHint(router, GROUP, "GET", "/northbound");

module.exports = router;

