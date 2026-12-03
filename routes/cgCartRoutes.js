const express = require("express");
const router = express.Router();
const dto = require("../dtos/cgCartDto");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/CGCART";

/**
 * @swagger
 * components:
 *   schemas:
 *     CGCartPark:
 *       type: object
 *       properties:
 *         id: { type: string }
 *         parkName: { type: string }
 *         location: { type: string }
 *         description: { type: string }
 *         adultPrice: { type: number }
 *         childPrice: { type: number }
 *         imageUrl: { type: string }
 *         reviews:
 *           type: array
 *           items: { type: string }

 *     CGCartItem:
 *       type: object
 *       properties:
 *         park:
 *           $ref: '#/components/schemas/CGCartPark'
 *         numAdults: { type: number }
 *         numChildren: { type: number }
 *         numDays: { type: number }
 *         resStart: { type: string }
 *         resEnd: { type: string }
 *         totalPrice: { type: number }

 *     CGCart:
 *       type: object
 *       properties:
 *         userId: { type: number }
 *         uid: { type: string }
 *         transactionTotal: { type: number }
 *         paymentId: { type: string }
 *         resStart: { type: string }
 *         resEnd: { type: string }
 *         items:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/CGCartItem'
 *         useremail: { type: string }
 *         parkId: { type: number }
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
 * /api/CGCART/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Accepts a full CGCart DTO from the web client
 *     tags: [CGCART]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CGCart'
 *     responses:
 *       201:
 *         description: CGCart DTO stored successfully
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, dto.postCGCart);
credentialHint(router, GROUP, "POST", "/");

module.exports = router;
