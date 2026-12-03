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
 *       required:
 *         - id
 *         - batchname
 *       properties:
 *         id:
 *           type: integer
 *         batchname:
 *           type: string
 *         filelocationpath:
 *           type: string
 *         batchtype:
 *           type: integer
 *         batchstatus:
 *           type: integer
 *         batchstart:
 *           type: string
 *           format: date-time
 *         batchend:
 *           type: string
 *           format: date-time
 *         qtystart:
 *           type: integer
 *         qtyend:
 *           type: integer
 *         qtyexpected:
 *           type: integer
 *         qtyactual:
 *           type: integer
 *         qtyerror:
 *           type: integer
 *         qty:
 *           type: integer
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
 *         id: 1
 *         batchname: "Nightly Import"
 *         filelocationpath: "/data/imports/batch1.csv"
 *         batchtype: 2
 *         batchstatus: 1
 *         batchstart: "2026-02-05T00:27:53.038Z"
 *         batchend: "2026-02-05T00:45:10.000Z"
 *         qtystart: 0
 *         qtyend: 500
 *         qtyexpected: 500
 *         qtyactual: 498
 *         qtyerror: 2
 *         qty: 500
 */

/**
 * @swagger
 * /api/batches/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all batches
 *     tags: [Batch]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of batches
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Batch'
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/'), fusionAuth, controller.getAllBatches);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/batches/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a batch by ID
 *     tags: [Batch]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Numeric ID of the batch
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
 */
router.get(secure('/:id'), fusionAuth, controller.getBatchById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/batches/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new batch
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
 *             $ref: '#/components/schemas/Batch'
 *     responses:
 *       201:
 *         description: Batch created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Batch'
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/'), fusionAuth, controller.createBatch);
credentialHint(router, GROUP, "POST", "/");

module.exports = router;
