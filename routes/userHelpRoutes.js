const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require("../controllers/userHelpController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/userhelp";

/**
 * @swagger
 * components:
 *   schemas:
 *     UserHelp:
 *       type: object
 *       required:
 *         - ticketid
 *         - emplid
 *         - descr
 *         - severity
 *         - userid
 *         - email
 *         - fullname
 *         - bestcontactnumber
 *         - ticketdate
 *         - ticketstatus
 *       properties:
 *         ticketid:
 *           type: string
 *           example: "TCK-1001"
 *         emplid:
 *           type: number
 *           example: 12345
 *         descr:
 *           type: string
 *           example: "Unable to log into system"
 *         severity:
 *           type: number
 *           example: 2
 *         userid:
 *           type: number
 *           example: 789
 *         email:
 *           type: string
 *           example: "user@example.com"
 *         fullname:
 *           type: string
 *           example: "John Doe"
 *         bestcontactnumber:
 *           type: string
 *           example: "555-123-4567"
 *         replied:
 *           type: string
 *           example: "Yes"
 *         repliedmanagerid:
 *           type: string
 *           example: "MGR-001"
 *         repliedmanagerphone:
 *           type: string
 *           example: "555-987-6543"
 *         repliedmanageremail:
 *           type: string
 *           example: "manager@example.com"
 *         ticketdate:
 *           type: string
 *           format: date-time
 *           example: "2026-02-06T14:33:00.564Z"
 *         responsedate:
 *           type: string
 *           format: date-time
 *           example: "2026-02-06T15:00:00.000Z"
 *         ticketstatus:
 *           type: string
 *           example: "Open"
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
 * /userhelp/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [UserHelp]
 *     summary: Get all user help tickets
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of tickets
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: "#/components/schemas/UserHelp"
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *
 *   post:
 *     tags: [UserHelp]
 *     summary: Create a new user help ticket
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/UserHelp"
 *     responses:
 *       201:
 *         description: Ticket created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */

/**
 * @swagger
 * /userhelp/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [UserHelp]
 *     summary: Get a ticket by ID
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
 *         description: Ticket found
 *       404:
 *         description: Not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *
 *   put:
 *     tags: [UserHelp]
 *     summary: Update a ticket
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
 *             $ref: "#/components/schemas/UserHelp"
 *     responses:
 *       200:
 *         description: Ticket updated
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *
 *   delete:
 *     tags: [UserHelp]
 *     summary: Delete a ticket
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
 *         description: Ticket deleted
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */

// ---------------- EXPRESS ROUTES ----------------

router.post(secure("/"), fusionAuth, controller.createTicket);
credentialHint(router, GROUP, "POST", "/");
router.get(secure("/"), fusionAuth, controller.getTickets);
credentialHint(router, GROUP, "GET", "/");
router.get(secure("/:id"), fusionAuth, controller.getTicketById);
credentialHint(router, GROUP, "GET", "/:id");
router.put(secure("/:id"), fusionAuth, controller.updateTicket);
credentialHint(router, GROUP, "PUT", "/:id");
router.delete(secure("/:id"), fusionAuth, controller.deleteTicket);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
