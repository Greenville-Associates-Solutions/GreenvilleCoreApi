const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require("../controllers/downloadLogController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/downloadlogs";

/**
 * @swagger
 * tags:
 *   name: DownloadLogs
 *   description: Software download tracking
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     DownloadLog:
 *       type: object
 *       required:
 *         - downloadsource
 *         - date
 *         - userid
 *         - useremail
 *         - referralsource
 *       properties:
 *         _id:
 *           type: string
 *         downloadsource:
 *           type: string
 *         date:
 *           type: string
 *         userid:
 *           type: string
 *         useremail:
 *           type: string
 *           format: email
 *         referralsource:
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
 * /downloadlogs/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all download logs
 *     tags: [DownloadLogs]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of download logs
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/DownloadLog'
 *       500:
 *         description: Server error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, controller.getDownloadLogs);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /downloadlogs/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a download log entry
 *     tags: [DownloadLogs]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/DownloadLog'
 *     responses:
 *       201:
 *         description: Download log created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DownloadLog'
 *       400:
 *         description: Validation error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, controller.createDownloadLog);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /downloadlogs/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a download log by ID
 *     tags: [DownloadLogs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Download log found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DownloadLog'
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, controller.getDownloadLogById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /downloadlogs/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a download log
 *     tags: [DownloadLogs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/DownloadLog'
 *     responses:
 *       200:
 *         description: Download log updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DownloadLog'
 *       400:
 *         description: Validation error
 *       404:
 *         description: Not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, controller.updateDownloadLog);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /downloadlogs/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a download log
 *     tags: [DownloadLogs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Download log deleted
 *       404:
 *         description: Not found
 *       500:
 *         description: Server error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, controller.deleteDownloadLog);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
