const express = require("express");
const router = express.Router();
const { numberParam, objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
router.param("bookingId", numberParam);
router.param("userid", numberParam);
const paymentController = require("../controllers/paymentController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/payments";

/**
 * @swagger
 * components:
 *   schemas:
 *     Payment:
 *       type: object
 *       required:
 *         - paymentId
 *         - bookingId
 *         - paymentMethod
 *         - amountPaid
 *         - paymentDate
 *         - transactionId
 *         - userid
 *       properties:
 *         paymentId:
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
 *         paymentDate:
 *           type: string
 *         transactionId:
 *           type: string
 *         useridasstring:
 *           type: string
 *         transtype:
 *           type: string
 *         refundTransactionId:
 *           type: string
 *         amountRefunded:
 *           type: number
 *         fullname:
 *           type: string
 *         userid:
 *           type: number
 *         possource:
 *           type: string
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
 * /payments/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Payments]
 *     summary: Get all payments
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of payments
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: "#/components/schemas/Payment"
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, paymentController.getPayments);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /payments/{apiusername}/{apipassword}/{token}:
 *   post:
 *     tags: [Payments]
 *     summary: Create a new payment
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/Payment"
 *     responses:
 *       201:
 *         description: Payment created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, paymentController.createPayment);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /payments/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Payments]
 *     summary: Get a payment by ID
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
 *         description: Payment found
 *       404:
 *         description: Payment not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, paymentController.getPaymentById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /payments/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     tags: [Payments]
 *     summary: Update a payment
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
 *             $ref: "#/components/schemas/Payment"
 *     responses:
 *       200:
 *         description: Payment updated
 *       404:
 *         description: Payment not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, paymentController.updatePayment);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /payments/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     tags: [Payments]
 *     summary: Delete a payment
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
 *         description: Payment deleted
 *       404:
 *         description: Payment not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, paymentController.deletePayment);
credentialHint(router, GROUP, "DELETE", "/:id");

/**
 * @swagger
 * /payments/user/{userid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Payments]
 *     summary: Get all payments for a specific user
 *     parameters:
 *       - in: path
 *         name: userid
 *         required: true
 *         schema:
 *           type: number
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Payments for the user
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/user/:userid"), fusionAuth, paymentController.getPaymentsByUser);
credentialHint(router, GROUP, "GET", "/user/:userid");

/**
 * @swagger
 * /payments/booking/{bookingId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Payments]
 *     summary: Get payments by booking ID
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
 *         description: Payments for the booking
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/booking/:bookingId"), fusionAuth, paymentController.getPaymentsByBooking);
credentialHint(router, GROUP, "GET", "/booking/:bookingId");

/**
 * @swagger
 * /payments/transaction/{transactionId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Payments]
 *     summary: Get payments by transaction ID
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
 *         description: Payments for the transaction
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/transaction/:transactionId"), fusionAuth, paymentController.getPaymentsByTransaction);
credentialHint(router, GROUP, "GET", "/transaction/:transactionId");

module.exports = router;

