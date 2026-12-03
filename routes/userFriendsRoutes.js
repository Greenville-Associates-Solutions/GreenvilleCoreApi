// File: routes/userFriendsRoutes.js

const express = require('express');
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require('../controllers/userFriendsController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/userfriends";

/**
 * @swagger
 * components:
 *   schemas:
 *     UserFriends:
 *       type: object
 *       required:
 *         - _id
 *         - userId
 *         - friendId
 *       properties:
 *         _id:
 *           type: string
 *         userId:
 *           type: string
 *         friendId:
 *           type: string
 *         friendName:
 *           type: string
 *         canSeeLocation:
 *           type: boolean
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
 * /api/userfriends/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Add a new friend (approved friendship)
 *     tags: [UserFriends]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/'), fusionAuth, controller.addFriend);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/userfriends/user/{userId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all friends for a user
 *     tags: [UserFriends]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/user/:userId'), fusionAuth, controller.getFriendsByUser);
credentialHint(router, GROUP, "GET", "/user/:userId");

/**
 * @swagger
 * /api/userfriends/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a single friend record by _id
 *     tags: [UserFriends]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/:id'), fusionAuth, controller.getFriendById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/userfriends/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a friend record by _id
 *     tags: [UserFriends]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/:id'), fusionAuth, controller.deleteFriend);
credentialHint(router, GROUP, "DELETE", "/:id");

/**
 * @swagger
 * /api/userfriends/user/{userId}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete all friends for a user
 *     tags: [UserFriends]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/user/:userId'), fusionAuth, controller.deleteFriendsByUser);
credentialHint(router, GROUP, "DELETE", "/user/:userId");

module.exports = router;
