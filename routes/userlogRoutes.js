const express = require("express");
const router = express.Router();
const { numberParam, objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
router.param("uid", numberParam);
const controller = require("../controllers/userLogController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/userlog";

/**
 * @swagger
 * tags:
 *   name: UserLog
 *   description: User login and activity logs
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     UserLog:
 *       type: object
 *       required:
 *         - uid
 *         - username
 *         - description
 *       properties:
 *         uid:
 *           type: number
 *         username:
 *           type: string
 *         hashid:
 *           type: number
 *         mongoid:
 *           type: string
 *         location:
 *           type: string
 *         loginstatus:
 *           type: string
 *         ipaddress:
 *           type: string
 *         description:
 *           type: string
 *         uiorigin:
 *           type: string
 *         instance:
 *           type: string
 *         region:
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
 * /api/userlog/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all user logs
 *     tags: [UserLog]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of all user logs
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, controller.getAll);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/userlog/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new user log entry
 *     tags: [UserLog]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserLog'
 *     responses:
 *       201:
 *         description: Created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, controller.createLog);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/userlog/id/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a user log by Mongo _id
 *     tags: [UserLog]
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
 *         description: User log found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/id/:id"), fusionAuth, controller.getById);
credentialHint(router, GROUP, "GET", "/id/:id");

/**
 * @swagger
 * /api/userlog/uid/{uid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get user logs by UID
 *     tags: [UserLog]
 *     parameters:
 *       - in: path
 *         name: uid
 *         required: true
 *         schema:
 *           type: number
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of logs
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/uid/:uid"), fusionAuth, controller.getByUid);
credentialHint(router, GROUP, "GET", "/uid/:uid");

/**
 * @swagger
 * /api/userlog/mongoid/{mongoid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get user logs by mongoid field
 *     tags: [UserLog]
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
 *         description: List of logs
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/mongoid/:mongoid"), fusionAuth, controller.getByMongoId);
credentialHint(router, GROUP, "GET", "/mongoid/:mongoid");

/**
 * @swagger
 * /api/userlog/id/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a user log by Mongo _id
 *     tags: [UserLog]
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
 *             $ref: '#/components/schemas/UserLog'
 *     responses:
 *       200:
 *         description: Updated
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/id/:id"), fusionAuth, controller.updateById);
credentialHint(router, GROUP, "PUT", "/id/:id");

/**
 * @swagger
 * /api/userlog/uid/{uid}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a user log by UID
 *     tags: [UserLog]
 *     parameters:
 *       - in: path
 *         name: uid
 *         required: true
 *         schema:
 *           type: number
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserLog'
 *     responses:
 *       200:
 *         description: Updated
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/uid/:uid"), fusionAuth, controller.updateByUid);
credentialHint(router, GROUP, "PUT", "/uid/:uid");

/**
 * @swagger
 * /api/userlog/mongoid/{mongoid}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a user log by mongoid field
 *     tags: [UserLog]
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
 *             $ref: '#/components/schemas/UserLog'
 *     responses:
 *       200:
 *         description: Updated
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/mongoid/:mongoid"), fusionAuth, controller.updateByMongoId);
credentialHint(router, GROUP, "PUT", "/mongoid/:mongoid");

module.exports = router;
