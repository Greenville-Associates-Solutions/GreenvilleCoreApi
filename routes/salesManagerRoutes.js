// routes/salesManagerRoutes.js
const express = require('express');
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require('../controllers/salesManagerController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/salesmanagers";

/**
 * @swagger
 * components:
 *   schemas:
 *     SalespersonSub:
 *       type: object
 *       properties:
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
 *
 *     SalesManager:
 *       type: object
 *       required:
 *         - fullname
 *         - username
 *       properties:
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
 *         defaultbranch:
 *           type: string
 *         defaultbranchid:
 *           type: string
 *         salespersonlist:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/SalespersonSub'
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
 *         fullname: Sarah Thompson
 *         username: sthompson
 *         firstname: Sarah
 *         address1: 123 Main St
 *         city: Charlotte
 *         state: NC
 *         zip: 28202
 *         phone: "555-1234"
 *         region: Southeast
 *         bu: Medical
 *         specialitytype: Oncology
 *         hiredate: 2023-01-01
 *         status: active
 *         defaultbranch: Charlotte HQ
 *         defaultbranchid: 60f7c0b8c2a4f72f9c8e1234
 *         salespersonlist:
 *           - fullname: John Doe
 *             username: jdoe
 *             status: active
 */

/**
 * @swagger
 * /api/salesmanagers/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new sales manager
 *     tags: [SalesManager]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SalesManager'
 *     responses:
 *       201:
 *         description: Sales manager created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/'), fusionAuth, controller.createManager);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/salesmanagers/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all sales managers
 *     tags: [SalesManager]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of sales managers
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/'), fusionAuth, controller.getManagers);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/salesmanagers/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a sales manager by ID
 *     tags: [SalesManager]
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
 *         description: Sales manager found
 *       404:
 *         description: Not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/:id'), fusionAuth, controller.getManagerById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/salesmanagers/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a sales manager
 *     tags: [SalesManager]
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
 *             $ref: '#/components/schemas/SalesManager'
 *     responses:
 *       200:
 *         description: Updated successfully
 *       404:
 *         description: Not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure('/:id'), fusionAuth, controller.updateManager);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /api/salesmanagers/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a sales manager
 *     tags: [SalesManager]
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
router.delete(secure('/:id'), fusionAuth, controller.deleteManager);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
