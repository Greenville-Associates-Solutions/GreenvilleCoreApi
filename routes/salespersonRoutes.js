// routes/salespersonRoutes.js
const express = require('express');
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require('../controllers/salespersonController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/salespeople";

/**
 * @swagger
 * components:
 *   schemas:
 *     Salesperson:
 *       type: object
 *       required:
 *         - fullname
 *         - username
 *       properties:
 *         id:
 *           type: string
 *           description: Auto-generated ID
 *         fullname:
 *           type: string
 *         username:
 *           type: string
 *         firstname:
 *           type: string
 *         address1:
 *           type: string
 *         address2:
 *           type: string
 *         city:
 *           type: string
 *         state:
 *           type: string
 *         zip:
 *           type: string
 *         phone:
 *           type: string
 *         cell:
 *           type: string
 *         btn:
 *           type: string
 *         managerid:
 *           type: string
 *         region:
 *           type: string
 *         bu:
 *           type: string
 *         specialitytype:
 *           type: string
 *         hiredate:
 *           type: string
 *           format: date
 *         status:
 *           type: string
 *           enum: [active, suspended, terminated, leave]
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
 *         fullname: John Doe
 *         username: jdoe
 *         firstname: John
 *         address1: 123 Main St
 *         city: New York
 *         state: NY
 *         zip: 10001
 *         phone: "555-1234"
 *         cell: "555-5678"
 *         btn: "BTN123"
 *         managerid: "60f7c0b8c2a4f72f9c8e1234"
 *         region: East
 *         bu: Sales
 *         specialitytype: Medical
 *         hiredate: 2024-01-01
 *         status: active
 */

/**
 * @swagger
 * /api/salespeople/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new salesperson
 *     tags: [Salesperson]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Salesperson'
 *     responses:
 *       201:
 *         description: Salesperson created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/'), fusionAuth, controller.createSalesperson);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/salespeople/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all salespeople
 *     tags: [Salesperson]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of salespeople
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/'), fusionAuth, controller.getSalespeople);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/salespeople/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a salesperson by ID
 *     tags: [Salesperson]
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
 *         description: Salesperson found
 *       404:
 *         description: Not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/:id'), fusionAuth, controller.getSalespersonById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/salespeople/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a salesperson
 *     tags: [Salesperson]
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
 *             $ref: '#/components/schemas/Salesperson'
 *     responses:
 *       200:
 *         description: Updated successfully
 *       404:
 *         description: Not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure('/:id'), fusionAuth, controller.updateSalesperson);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /api/salespeople/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a salesperson
 *     tags: [Salesperson]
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
 *         description: Deleted successfully
 *       404:
 *         description: Not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/:id'), fusionAuth, controller.deleteSalesperson);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
