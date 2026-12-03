const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const ProductReviewController = require("../controllers/ProductReviewController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
// Mounted at "/" in server.js, so the group path is empty and each route carries its own full "/productreviews..." segment.
const GROUP = "";

/**
 * @swagger
 * tags:
 *   name: ProductReviews
 *   description: Unified product + park + legacy review system
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Review:
 *       type: object
 *       required:
 *         - rating
 *         - review
 *       properties:
 *         uid:
 *           type: string
 *           nullable: true
 *           description: "MongoDB ObjectId of the user (new system)"
 *         uidGUID:
 *           type: string
 *           nullable: true
 *           description: "GUID user identifier (cross-system)"
 *
 *         userId:
 *           type: string
 *           nullable: true
 *           description: "Legacy user identifier (string)"
 *
 *         productId:
 *           type: string
 *           nullable: true
 *           description: "MongoDB ObjectId of the product"
 *         productGUID:
 *           type: string
 *           nullable: true
 *           description: "String-based product GUID or external product identifier"
 *
 *         parkId:
 *           type: string
 *           nullable: true
 *           description: "MongoDB ObjectId of the park"
 *         parkGUID:
 *           type: string
 *           nullable: true
 *           description: "String-based park GUID"
 *         parkLEGACY:
 *           type: string
 *           nullable: true
 *           description: "Legacy park identifier"
 *
 *         rating:
 *           type: number
 *           minimum: 1
 *           maximum: 5
 *           description: "Rating from 1 to 5"
 *
 *         title:
 *           type: string
 *           nullable: true
 *         review:
 *           type: string
 *           description: "Review text"
 *
 *         verifiedPurchase:
 *           type: boolean
 *           nullable: true
 *
 *         dateWritten:
 *           type: string
 *           nullable: true
 *         dateVisited:
 *           type: string
 *           nullable: true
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
 *       example:
 *         uid: "67a1b2c3d4e5f6a7b8c9d0e1"
 *         uidGUID: null
 *         userId: "legacy-user-001"
 *         productId: "69da6964c8294f8fb7ed38d4"
 *         productGUID: "SAP-CRYSTAL-001"
 *         parkId: null
 *         parkGUID: null
 *         parkLEGACY: null
 *         rating: 5
 *         title: "Crystal Light Masters Weekend... Amazing product"
 *         review: "Exceeded expectations!"
 *         verifiedPurchase: true
 *         dateWritten: "2026-04-12"
 *         dateVisited: "2026-04-10"
 */

/**
 * @swagger
 * /productreviews/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all reviews (product + park + legacy)
 *     tags: [ProductReviews]
 *     parameters:
 *       - in: query
 *         name: productId
 *         schema:
 *           type: string
 *         description: "Filter by product MongoDB ObjectId"
 *       - in: query
 *         name: productGUID
 *         schema:
 *           type: string
 *         description: "Filter by product GUID"
 *       - in: query
 *         name: parkId
 *         schema:
 *           type: string
 *         description: "Filter by park MongoDB ObjectId"
 *       - in: query
 *         name: parkGUID
 *         schema:
 *           type: string
 *         description: "Filter by park GUID"
 *       - in: query
 *         name: parkLEGACY
 *         schema:
 *           type: string
 *         description: "Filter by legacy park ID"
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
router.get(secure("/productreviews"), fusionAuth, ProductReviewController.getAllProductReviews);
credentialHint(router, GROUP, "GET", "/productreviews");

/**
 * @swagger
 * /productreviews/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a single review by ID
 *     tags: [ProductReviews]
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
router.get(secure("/productreviews/:id"), fusionAuth, ProductReviewController.getProductReviewById);
credentialHint(router, GROUP, "GET", "/productreviews/:id");

/**
 * @swagger
 * /productreviews/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new review (product + park + legacy)
 *     tags: [ProductReviews]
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
 *         description: Review created successfully
 *       400:
 *         description: Invalid input
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/productreviews"), fusionAuth, ProductReviewController.createProductReview);
credentialHint(router, GROUP, "POST", "/productreviews");

/**
 * @swagger
 * /productreviews/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a review
 *     tags: [ProductReviews]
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
router.put(secure("/productreviews/:id"), fusionAuth, ProductReviewController.updateProductReview);
credentialHint(router, GROUP, "PUT", "/productreviews/:id");

/**
 * @swagger
 * /productreviews/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a review
 *     tags: [ProductReviews]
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
 *         description: Review deleted successfully
 *       404:
 *         description: Review not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/productreviews/:id"), fusionAuth, ProductReviewController.deleteProductReview);
credentialHint(router, GROUP, "DELETE", "/productreviews/:id");

module.exports = router;
