const express = require("express");
const router = express.Router();
const { numberParam, objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
router.param("bookingId", numberParam);
const refundController = require("../controllers/refundController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/refunds";

/**
 * @swagger
 * components:
 *   schemas:
 *     Refund:
 *       type: object
 *       required:
 *         - refundId
 *         - bookingId
 *         - paymentMethod
 *         - amountPaid
 *         - amountRefunded
 *         - paymentDate
 *         - transactionId
 *       properties:
 *         refundId:
 *           type: number
 *         bookingId:
 *           type: number
 *         paymentMethod:
 *           type: string
 *         cardType:
 *           type: string
 *         cardLast4:
 *           type: string
 *         cardExpDate:
 *           type: string
 *         amountPaid:
 *           type: number
 *         amountRefunded:
 *           type: number
 *         paymentDate:
 *           type: string
 *         transactionId:
 *           type: string
 *         refundTransactionId:
 *           type: string
 *         useridasstring:
 *           type: string
 *         transtype:
 *           type: string
 *         fullname:
 *           type: string
 *         parkName:
 *           type: string
 *         state:
 *           type: string
 *         parkId:
 *           type: number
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
 */

/**
 * @swagger
 * /refunds/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Refunds]
 *     summary: Get all refunds
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of refunds
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: "#/components/schemas/Refund"
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, refundController.getRefunds);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /refunds/{apiusername}/{apipassword}/{token}:
 *   post:
 *     tags: [Refunds]
 *     summary: Create a new refund record
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/Refund"
 *     responses:
 *       201:
 *         description: Refund created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, refundController.createRefund);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /refunds/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Refunds]
 *     summary: Get a refund by ID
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
 *         description: Refund found
 *       404:
 *         description: Refund not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, refundController.getRefundById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /refunds/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     tags: [Refunds]
 *     summary: Update a refund record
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
 *             $ref: "#/components/schemas/Refund"
 *     responses:
 *       200:
 *         description: Refund updated
 *       404:
 *         description: Refund not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, refundController.updateRefund);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /refunds/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     tags: [Refunds]
 *     summary: Delete a refund record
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
 *         description: Refund deleted
 *       404:
 *         description: Refund not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, refundController.deleteRefund);
credentialHint(router, GROUP, "DELETE", "/:id");

/**
 * @swagger
 * /refunds/booking/{bookingId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Refunds]
 *     summary: Get refunds by booking ID
 *     parameters:
 *       - in: path
 *         name: bookingId
 *         required: true
 *         schema:
 *           type: number
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Refunds for the booking
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/booking/:bookingId"), fusionAuth, refundController.getRefundsByBooking);
credentialHint(router, GROUP, "GET", "/booking/:bookingId");

/**
 * @swagger
 * /refunds/transaction/{transactionId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Refunds]
 *     summary: Get refunds by transaction ID
 *     parameters:
 *       - in: path
 *         name: transactionId
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Refunds for the transaction
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/transaction/:transactionId"), fusionAuth, refundController.getRefundsByTransaction);
credentialHint(router, GROUP, "GET", "/transaction/:transactionId");

module.exports = router;
