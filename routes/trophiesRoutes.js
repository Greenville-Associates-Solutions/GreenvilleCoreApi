const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const trophiesController = require("../controllers/trophiesController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/trophies";

/**
 * @openapi
 * components:
 *   schemas:
 *     TrophyItem:
 *       type: object
 *       required:
 *         - id
 *         - title
 *       properties:
 *         id:
 *           type: string
 *         title:
 *           type: string
 *         competition:
 *           type: string
 *         year:
 *           type: string
 *         placement:
 *           type: string
 *         description:
 *           type: string
 *         imageUrl:
 *           type: string
 *     Trophies:
 *       type: object
 *       required:
 *         - installationId
 *       properties:
 *         id:
 *           type: string
 *           description: Auto-generated MongoDB ObjectId
 *         installationId:
 *           type: string
 *           description: Ties this record to installationdefault.conf's installationId
 *         name:
 *           type: string
 *         subtitle:
 *           type: string
 *         position:
 *           type: string
 *         address1:
 *           type: string
 *         address2:
 *           type: string
 *         description:
 *           type: string
 *         trophies:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/TrophyItem'
 *         updatedBy:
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
 *       example:
 *         id: "67a1b2c3d4e5f6a7b8c9d0e1"
 *         installationId: "usc242"
 *         name: "John S. Stritzinger"
 *         subtitle: "Global Tech Executive"
 *         position: "Graduate Assistant - University of South Carolina"
 *         address1: "1800 Washington Street"
 *         address2: "Columbia, South Carolina 29201"
 *         description: "A collection of competitive achievements and trophies..."
 *         trophies:
 *           - id: "1"
 *             title: "First Place - Tech Innovation Challenge"
 *             competition: "National Technology Conference"
 *             year: "2024"
 *             placement: "1st Place"
 *             description: "Won first place for innovative enterprise architecture solution"
 *             imageUrl: ""
 *         updatedBy: "john"
 */

/**
 * @openapi
 * /trophies/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all trophies records
 *     tags:
 *       - Trophies
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of trophies records (client filters by installationId)
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Trophies'
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, trophiesController.getAllTrophies);
credentialHint(router, GROUP, "GET", "/");

/**
 * @openapi
 * /trophies/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a trophies record by ID
 *     tags:
 *       - Trophies
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Trophies record ID
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Trophies record found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Trophies'
 *       404:
 *         description: Trophies record not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, trophiesController.getTrophiesById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @openapi
 * /trophies/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new trophies record
 *     tags:
 *       - Trophies
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Trophies'
 *     responses:
 *       201:
 *         description: Trophies record created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Trophies'
 *       400:
 *         description: Invalid input
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, trophiesController.createTrophies);
credentialHint(router, GROUP, "POST", "/");

/**
 * @openapi
 * /trophies/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a trophies record
 *     tags:
 *       - Trophies
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Trophies record ID
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Trophies'
 *     responses:
 *       200:
 *         description: Trophies record updated
 *       404:
 *         description: Trophies record not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, trophiesController.updateTrophies);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @openapi
 * /trophies/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a trophies record
 *     tags:
 *       - Trophies
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Trophies record ID
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Trophies record deleted
 *       404:
 *         description: Trophies record not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, trophiesController.deleteTrophies);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
