const express = require('express');
const router = express.Router();
const { numberParam } = require("../middleware/validateParams");
router.param("id", numberParam);
const controller = require('../controllers/userNoticeController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/notices";

/**
 * @swagger
 * components:
 *   schemas:
 *     UserNotice:
 *       type: object
 *       required:
 *         - description
 *         - mongoid
 *         - username
 *       properties:
 *         id:
 *           type: number
 *         description:
 *           type: string
 *         noticeDatetime:
 *           type: string
 *           format: date-time
 *         noticetype:
 *           type: string
 *         emailgwtype:
 *           type: string
 *         mongoid:
 *           type: string
 *         isDeleted:
 *           type: boolean
 *           default: false
 *         username:
 *           type: string
 *         userid:
 *           type: number
 *         useridstring:
 *           type: string
 *         emailaddress:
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
 * tags:
 *   name: UserNotices
 *   description: API for managing user notices
 */

/**
 * @swagger
 * /api/notices/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all user notices
 *     tags: [UserNotices]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of notices
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/UserNotice'
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/'), fusionAuth, controller.getAllNotices);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/notices/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a notice by numeric ID
 *     tags: [UserNotices]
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
 *         description: A single notice
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UserNotice'
 *       404:
 *         description: Notice not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/:id'), fusionAuth, controller.getNoticeById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/notices/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new notice
 *     tags: [UserNotices]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserNotice'
 *     responses:
 *       201:
 *         description: Notice created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UserNotice'
 *       400:
 *         description: Invalid input
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/'), fusionAuth, controller.createNotice);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/notices/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a notice by numeric ID
 *     tags: [UserNotices]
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
 *             $ref: '#/components/schemas/UserNotice'
 *     responses:
 *       200:
 *         description: Notice updated
 *       404:
 *         description: Notice not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure('/:id'), fusionAuth, controller.updateNotice);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /api/notices/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a notice by numeric ID
 *     tags: [UserNotices]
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
 *         description: Notice deleted
 *       404:
 *         description: Notice not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/:id'), fusionAuth, controller.deleteNotice);
credentialHint(router, GROUP, "DELETE", "/:id");


// -----------------------------------------------------
// MONGOID-BASED ROUTES
// -----------------------------------------------------

/**
 * @swagger
 * /api/notices/mongo/{mongoid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all notices by mongoid
 *     tags: [UserNotices]
 *     parameters:
 *       - in: path
 *         name: mongoid
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Notices for the given mongoid
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/UserNotice'
 *       404:
 *         description: No notices found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/mongo/:mongoid'), fusionAuth, controller.getNoticesByMongoId);
credentialHint(router, GROUP, "GET", "/mongo/:mongoid");

/**
 * @swagger
 * /api/notices/mongo/one/{mongoid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a single notice by mongoid
 *     tags: [UserNotices]
 *     parameters:
 *       - in: path
 *         name: mongoid
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: A single notice
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UserNotice'
 *       404:
 *         description: Notice not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/mongo/one/:mongoid'), fusionAuth, controller.getNoticeByMongoId);
credentialHint(router, GROUP, "GET", "/mongo/one/:mongoid");

/**
 * @swagger
 * /api/notices/mongo/{mongoid}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a notice by mongoid
 *     tags: [UserNotices]
 *     parameters:
 *       - in: path
 *         name: mongoid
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
 *             $ref: '#/components/schemas/UserNotice'
 *     responses:
 *       200:
 *         description: Notice updated
 *       404:
 *         description: Notice not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure('/mongo/:mongoid'), fusionAuth, controller.updateNoticeByMongoId);
credentialHint(router, GROUP, "PUT", "/mongo/:mongoid");

/**
 * @swagger
 * /api/notices/mongo/{mongoid}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a notice by mongoid
 *     tags: [UserNotices]
 *     parameters:
 *       - in: path
 *         name: mongoid
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Notice deleted
 *       404:
 *         description: Notice not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/mongo/:mongoid'), fusionAuth, controller.deleteNoticeByMongoId);
credentialHint(router, GROUP, "DELETE", "/mongo/:mongoid");

module.exports = router;
