const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
router.param("productId", objectIdParam);
const reviewController = require("../controllers/reviewController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/reviews";

/**
 * @openapi
 * components:
 *   schemas:
 *     Review:
 *       type: object
 *       required:
 *         - productId
 *         - userId
 *         - rating
 *         - review
 *       properties:
 *         id:
 *           type: string
 *         productId:
 *           type: string
 *           description: MongoDB ObjectId of the product
 *         userId:
 *           type: string
 *           description: MongoDB ObjectId of the user
 *         rating:
 *           type: number
 *           minimum: 1
 *           maximum: 5
 *         title:
 *           type: string
 *         review:
 *           type: string
 *         verifiedPurchase:
 *           type: boolean
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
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
 *       example:
 *         productId: "67a1b2c3d4e5f6a7b8c9d0e1"
 *         userId: "66f1a2b3c4d5e6f7a8b9c0d1"
 *         rating: 5
 *         title: "Amazing product"
 *         review: "Exceeded expectations!"
 *         verifiedPurchase: true
 */

/**
 * @openapi
 * /reviews/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all reviews
 *     tags:
 *       - Reviews
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of reviews
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Review'
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, reviewController.getAllReviews);
credentialHint(router, GROUP, "GET", "/");

/**
 * @openapi
 * /reviews/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a review by ID
 *     tags:
 *       - Reviews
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
 *         description: Review found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Review'
 *       404:
 *         description: Review not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, reviewController.getReviewById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @openapi
 * /reviews/product/{productId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all reviews for a product
 *     tags:
 *       - Reviews
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of reviews for the product
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/product/:productId"), fusionAuth, reviewController.getReviewsByProduct);
credentialHint(router, GROUP, "GET", "/product/:productId");

/**
 * @openapi
 * /reviews/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new review
 *     tags:
 *       - Reviews
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Review'
 *     responses:
 *       201:
 *         description: Review created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, reviewController.createReview);
credentialHint(router, GROUP, "POST", "/");

/**
 * @openapi
 * /reviews/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a review
 *     tags:
 *       - Reviews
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
 *             $ref: '#/components/schemas/Review'
 *     responses:
 *       200:
 *         description: Review updated
 *       404:
 *         description: Review not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, reviewController.updateReview);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @openapi
 * /reviews/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a review
 *     tags:
 *       - Reviews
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
 *         description: Review deleted
 *       404:
 *         description: Review not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, reviewController.deleteReview);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
