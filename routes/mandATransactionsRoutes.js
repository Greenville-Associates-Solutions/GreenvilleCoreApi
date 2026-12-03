const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const mandATransactionsController = require("../controllers/mandATransactionsController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/matransactions";

/**
 * @openapi
 * components:
 *   schemas:
 *     Transaction:
 *       type: object
 *       required:
 *         - id
 *         - dealName
 *       properties:
 *         id:
 *           type: string
 *         dealName:
 *           type: string
 *         acquirer:
 *           type: string
 *         target:
 *           type: string
 *         year:
 *           type: string
 *         value:
 *           type: string
 *         type:
 *           type: string
 *           enum: [Acquisition, Merger, Divestiture]
 *         status:
 *           type: string
 *         description:
 *           type: string
 *     MandATransactions:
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
 *         transactions:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Transaction'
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
 *         description: "A record of mergers and acquisitions..."
 *         transactions:
 *           - id: "1"
 *             dealName: "Tech Innovations Acquisition"
 *             acquirer: "Global Tech Corp"
 *             target: "Innovation Labs Inc"
 *             year: "2024"
 *             value: "$50M"
 *             type: "Acquisition"
 *             status: "Completed"
 *             description: "Led technical due diligence and post-merger integration"
 *         updatedBy: "john"
 */

/**
 * @openapi
 * /matransactions/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all M&A transactions records
 *     tags:
 *       - MandATransactions
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of M&A transactions records (client filters by installationId)
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/MandATransactions'
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, mandATransactionsController.getAllMandATransactions);
credentialHint(router, GROUP, "GET", "/");

/**
 * @openapi
 * /matransactions/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a M&A transactions record by ID
 *     tags:
 *       - MandATransactions
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: M&A transactions record ID
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Record found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/MandATransactions'
 *       404:
 *         description: Record not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, mandATransactionsController.getMandATransactionsById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @openapi
 * /matransactions/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new M&A transactions record
 *     tags:
 *       - MandATransactions
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/MandATransactions'
 *     responses:
 *       201:
 *         description: Record created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/MandATransactions'
 *       400:
 *         description: Invalid input
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, mandATransactionsController.createMandATransactions);
credentialHint(router, GROUP, "POST", "/");

/**
 * @openapi
 * /matransactions/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a M&A transactions record
 *     tags:
 *       - MandATransactions
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: M&A transactions record ID
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/MandATransactions'
 *     responses:
 *       200:
 *         description: Record updated
 *       404:
 *         description: Record not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, mandATransactionsController.updateMandATransactions);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @openapi
 * /matransactions/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a M&A transactions record
 *     tags:
 *       - MandATransactions
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: M&A transactions record ID
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Record deleted
 *       404:
 *         description: Record not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, mandATransactionsController.deleteMandATransactions);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
