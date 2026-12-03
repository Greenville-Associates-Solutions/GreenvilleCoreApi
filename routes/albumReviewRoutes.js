const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("albumId", objectIdParam);
const { createAlbumReview, getReviewsByAlbum } = require("../controllers/albumReviewController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/albumreviews";

/**
 * @swagger
 * tags:
 *   name: AlbumReviews
 *   description: User reviews for albums
 */

/**
 * @swagger
 * /api/albumreviews/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new album review
 *     tags: [AlbumReviews]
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
 *               albumId:
 *                 type: string
 *                 example: "665f3b2c9a1e4c0012d9fabc"
 *               userId:
 *                 type: string
 *                 example: "user-123"
 *               rating:
 *                 type: number
 *                 example: 4
 *               reviewText:
 *                 type: string
 *                 example: "Solid album with great production."
 *     responses:
 *       201:
 *         description: Album review created successfully
 *       500:
 *         description: Server error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, createAlbumReview);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/albumreviews/album/{albumId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all reviews for a specific album
 *     tags: [AlbumReviews]
 *     parameters:
 *       - in: path
 *         name: albumId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the album
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of album reviews
 *       500:
 *         description: Server error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/album/:albumId"), fusionAuth, getReviewsByAlbum);
credentialHint(router, GROUP, "GET", "/album/:albumId");

module.exports = router;
