// routes/songReviewRoutes.js
const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("songId", objectIdParam);
const { createReview, getReviewsBySong } = require("../controllers/songReviewController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/songreviews";

/**
 * @swagger
 * tags:
 *   name: SongReviews
 *   description: User reviews for songs
 */

/**
 * @swagger
 * /api/songreviews/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new song review
 *     tags: [SongReviews]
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
 *               songId:
 *                 type: string
 *                 example: "665f3b2c9a1e4c0012d9fabc"
 *               userId:
 *                 type: string
 *                 example: "user-123"
 *               rating:
 *                 type: number
 *                 example: 5
 *               reviewText:
 *                 type: string
 *                 example: "Amazing song, loved the production!"
 *     responses:
 *       201:
 *         description: Review created successfully
 *       500:
 *         description: Server error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, createReview);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/songreviews/song/{songId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all reviews for a specific song
 *     tags: [SongReviews]
 *     parameters:
 *       - in: path
 *         name: songId
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the song
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of reviews for the song
 *       500:
 *         description: Server error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/song/:songId"), fusionAuth, getReviewsBySong);
credentialHint(router, GROUP, "GET", "/song/:songId");

module.exports = router;
