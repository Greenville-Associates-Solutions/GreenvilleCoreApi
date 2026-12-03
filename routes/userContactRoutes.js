const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require("../controllers/userContactsController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/usercontacts";

/**
 * @swagger
 * components:
 *   schemas:
 *     UserContact:
 *       type: object
 *       required:
 *         - phone
 *         - email
 *         - address1
 *         - city
 *         - state
 *         - zip
 *         - country
 *       properties:
 *         phone:
 *           type: string
 *           example: "555-123-4567"
 *         email:
 *           type: string
 *           example: "user@example.com"
 *         address1:
 *           type: string
 *           example: "123 Main St"
 *         address2:
 *           type: string
 *           example: "Apt 4B"
 *         city:
 *           type: string
 *           example: "Columbia"
 *         state:
 *           type: string
 *           example: "SC"
 *         zip:
 *           type: string
 *           example: "29201"
 *         country:
 *           type: string
 *           example: "USA"
 *         fax:
 *           type: string
 *           example: "555-987-6543"
 *         description:
 *           type: string
 *           example: "I need a quotation on an Enterprise Site License."
 *         createdAt:
 *           type: string
 *         updatedAt:
 *           type: string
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
 * /usercontacts/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [UserContacts]
 *     summary: Get all user contacts
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of contacts
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: "#/components/schemas/UserContact"
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *
 *   post:
 *     tags: [UserContacts]
 *     summary: Create a new user contact entry
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/UserContact"
 *     responses:
 *       201:
 *         description: Contact created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */

/**
 * @swagger
 * /usercontacts/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [UserContacts]
 *     summary: Get a contact by ID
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
 *         description: Contact found
 *       404:
 *         description: Not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *
 *   put:
 *     tags: [UserContacts]
 *     summary: Update a contact entry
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
 *             $ref: "#/components/schemas/UserContact"
 *     responses:
 *       200:
 *         description: Contact updated
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *
 *   delete:
 *     tags: [UserContacts]
 *     summary: Delete a contact entry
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
 *         description: Contact deleted
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */

// ---------------- EXPRESS ROUTES ----------------

router.post(secure("/"), fusionAuth, controller.createContact);
credentialHint(router, GROUP, "POST", "/");
router.get(secure("/"), fusionAuth, controller.getContacts);
credentialHint(router, GROUP, "GET", "/");
router.get(secure("/:id"), fusionAuth, controller.getContactById);
credentialHint(router, GROUP, "GET", "/:id");
router.put(secure("/:id"), fusionAuth, controller.updateContact);
credentialHint(router, GROUP, "PUT", "/:id");
router.delete(secure("/:id"), fusionAuth, controller.deleteContact);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
