const express = require("express");
const router = express.Router();
const { numberParam, objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
router.param("bookingId", numberParam);
router.param("userid", numberParam);
const reservationController = require("../controllers/reservationController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/reservations";

/**
 * @swagger
 * components:
 *   schemas:
 *     Reservation:
 *       type: object
 *       required:
 *         - bookingId
 *         - uid
 *         - billingTelephoneNumber
 *         - creditCardType
 *         - creditCardLast4
 *         - creditCardExpDate
 *         - quantityAdults
 *         - quantityChildren
 *         - customerBillingName
 *         - totalAmount
 *         - transactionId
 *         - parkId
 *         - parkName
 *         - cartid
 *         - reservationtype
 *         - reservationstatus
 *         - resStart
 *         - resEnd
 *         - userid
 *       properties:
 *         bookingId:
 *           type: number
 *         uid:
 *           type: string
 *         billingTelephoneNumber:
 *           type: string
 *         creditCardType:
 *           type: string
 *         creditCardLast4:
 *           type: string
 *         creditCardExpDate:
 *           type: string
 *         quantityAdults:
 *           type: number
 *         quantityChildren:
 *           type: number
 *         customerBillingName:
 *           type: string
 *         totalAmount:
 *           type: number
 *         transactionId:
 *           type: string
 *         parkId:
 *           type: number
 *         parkName:
 *           type: string
 *         cartid:
 *           type: string
 *         reservationtype:
 *           type: string
 *         reservationstatus:
 *           type: string
 *         reversetransactionid:
 *           type: string
 *         cancellationrefund:
 *           type: number
 *         cartDetailsJson:
 *           type: string
 *         totalcartitems:
 *           type: number
 *         reference:
 *           type: string
 *         subReference:
 *           type: string
 *         adults:
 *           type: number
 *         children:
 *           type: number
 *         resStart:
 *           type: string
 *           format: date-time
 *         resEnd:
 *           type: string
 *           format: date-time
 *         tentsites:
 *           type: number
 *         parkGuid:
 *           type: string
 *         numDays:
 *           type: number
 *         possource:
 *           type: string
 *         userid:
 *           type: number
 *         emailnoticeaddress:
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
 * /reservations/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Reservations]
 *     summary: Get all reservations
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of reservations
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: "#/components/schemas/Reservation"
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, reservationController.getReservations);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /reservations/{apiusername}/{apipassword}/{token}:
 *   post:
 *     tags: [Reservations]
 *     summary: Create a new reservation
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/Reservation"
 *     responses:
 *       201:
 *         description: Reservation created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, reservationController.createReservation);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /reservations/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Reservations]
 *     summary: Get a reservation by ID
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
 *         description: Reservation found
 *       404:
 *         description: Reservation not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, reservationController.getReservationById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /reservations/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     tags: [Reservations]
 *     summary: Update a reservation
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
 *             $ref: "#/components/schemas/Reservation"
 *     responses:
 *       200:
 *         description: Reservation updated
 *       404:
 *         description: Reservation not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, reservationController.updateReservation);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /reservations/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     tags: [Reservations]
 *     summary: Delete a reservation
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
 *         description: Reservation deleted
 *       404:
 *         description: Reservation not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, reservationController.deleteReservation);
credentialHint(router, GROUP, "DELETE", "/:id");

/**
 * @swagger
 * /reservations/booking/{bookingId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Reservations]
 *     summary: Get reservations by booking ID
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
 *         description: Reservations for the booking
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/booking/:bookingId"), fusionAuth, reservationController.getReservationsByBooking);
credentialHint(router, GROUP, "GET", "/booking/:bookingId");

/**
 * @swagger
 * /reservations/user/{userid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Reservations]
 *     summary: Get reservations by user ID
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
 *         description: Reservations for the user
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/user/:userid"), fusionAuth, reservationController.getReservationsByUser);
credentialHint(router, GROUP, "GET", "/user/:userid");

module.exports = router;
