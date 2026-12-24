const express = require('express');
const router = express.Router();
const { numberParam } = require("../middleware/validateParams");
router.param("id", numberParam);
const controller = require('../controllers/batchController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/batches";

/**
 * @swagger
 * components:
 *   schemas:
 *     Batch:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           readOnly: true
 *         batchname:
 *           type: string
 *           maxLength: 255
 *         batchguid:
 *           type: string
 *           format: uuid
 *           readOnly: true
 *         filelocationpath:
 *           type: string
 *           maxLength: 1000
 *         batchtype:
 *           type: integer
 *           nullable: true
 *         batchstatus:
 *           type: integer
 *           nullable: true
 *         description:
 *           type: string
 *           maxLength: 255
 *           nullable: true
 *         aimodelversioninfo:
 *           type: string
 *           nullable: true
 *         apihostid:
 *           type: integer
 *           nullable: true
 *         batchstart:
 *           type: string
 *           format: date-time
 *           nullable: true
 *         batchend:
 *           type: string
 *           format: date-time
 *           nullable: true
 *         qtystart:
 *           type: integer
 *           nullable: true
 *         qtyend:
 *           type: integer
 *           nullable: true
 *         qtyexpected:
 *           type: integer
 *           nullable: true
 *         qtyactual:
 *           type: integer
 *           nullable: true
 *         qtyerror:
 *           type: integer
 *           nullable: true
 *         qty:
 *           type: integer
 *           nullable: true
 *         endpointsprocessed:
 *           type: integer
 *           nullable: true
 *         totalunittests:
 *           type: integer
 *           nullable: true
 *           readOnly: true
 *         insertdate:
 *           type: string
 *           format: date-time
 *           readOnly: true
 *         lastupdatedate:
 *           type: string
 *           format: date-time
 *           readOnly: true
 *         softdeletedate:
 *           type: string
 *           format: date-time
 *           nullable: true
 *           readOnly: true
 *         isdeleted:
 *           type: boolean
 *           readOnly: true
 *     BatchCreate:
 *       allOf:
 *         - $ref: '#/components/schemas/Batch'
 *         - type: object
 *           required:
 *             - batchname
 *     BatchUpdate:
 *       allOf:
 *         - $ref: '#/components/schemas/Batch'
 */

/**
 * @swagger
 * /api/batches/unittest-total/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get the total unit tests run across non-deleted batches
 *     tags: [Batch]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Total saved unit tests
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 totalUnitTestsRunAllTime:
 *                   type: integer
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/batches/unittest-total:
 *   get:
 *     summary: Credential hint for the unit-test total route
 *     tags: [Batch]
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/unittest-total'), fusionAuth, controller.getBatchUnitTestTotal);
credentialHint(router, GROUP, "GET", "/unittest-total");

/**
 * @swagger
 * /api/batches/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all non-deleted batches, newest first
 *     tags: [Batch]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Batches
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Batch'
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *   post:
 *     summary: Create a batch
 *     tags: [Batch]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/BatchCreate'
 *     responses:
 *       201:
 *         description: Batch created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Batch'
 *       400:
 *         description: BatchName is required or the request is invalid
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/batches:
 *   get:
 *     summary: Credential hint for listing batches
 *     tags: [Batch]
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *   post:
 *     summary: Credential hint for creating a batch
 *     tags: [Batch]
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/'), fusionAuth, controller.getAllBatches);
credentialHint(router, GROUP, "GET", "/");
router.post(secure('/'), fusionAuth, controller.createBatch);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/batches/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a non-deleted batch by ID
 *     tags: [Batch]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Batch found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Batch'
 *       404:
 *         description: Batch not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *   put:
 *     summary: Update supplied batch fields
 *     description: Only fields included in the request body are updated; totalunittests is recalculated by the API.
 *     tags: [Batch]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/BatchUpdate'
 *     responses:
 *       200:
 *         description: Batch updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Batch'
 *       400:
 *         description: Invalid request
 *       404:
 *         description: Batch not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *   delete:
 *     summary: Soft-delete a batch
 *     tags: [Batch]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Batch soft-deleted
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 id:
 *                   type: integer
 *       404:
 *         description: Batch not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/batches/{id}:
 *   get:
 *     summary: Credential hint for getting a batch by ID
 *     tags: [Batch]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *   put:
 *     summary: Credential hint for updating a batch
 *     tags: [Batch]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *   delete:
 *     summary: Credential hint for deleting a batch
 *     tags: [Batch]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/:id'), fusionAuth, controller.getBatchById);
credentialHint(router, GROUP, "GET", "/:id");
router.put(secure('/:id'), fusionAuth, controller.updateBatch);
credentialHint(router, GROUP, "PUT", "/:id");
router.delete(secure('/:id'), fusionAuth, controller.deleteBatch);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
