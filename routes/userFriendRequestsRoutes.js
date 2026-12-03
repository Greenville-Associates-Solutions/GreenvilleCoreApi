// File: routes/userFriendRequestsRoutes.js

const express = require('express');
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require('../controllers/userFriendRequestsController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/userfriendrequests";

/**
 * @swagger
 * components:
 *   schemas:
 *     UserFriendRequests:
 *       type: object
 *       required:
 *         - _id
 *         - requesterId
 *         - targetId
 *       properties:
 *         _id:
 *           type: string
 *         requesterId:
 *           type: string
 *         requesterName:
 *           type: string
 *         targetId:
 *           type: string
 *         targetName:
 *           type: string
 *         status:
 *           type: string
 *           enum: [pending, accepted, rejected]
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
 * /api/userfriendrequests/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new friend request
 *     tags: [UserFriendRequests]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/'), fusionAuth, controller.createRequest);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/userfriendrequests/incoming/{userId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all incoming friend requests for a user
 *     tags: [UserFriendRequests]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/incoming/:userId'), fusionAuth, controller.getRequestsForUser);
credentialHint(router, GROUP, "GET", "/incoming/:userId");

/**
 * @swagger
 * /api/userfriendrequests/outgoing/{userId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all outgoing friend requests sent by a user
 *     tags: [UserFriendRequests]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/outgoing/:userId'), fusionAuth, controller.getRequestsByUser);
credentialHint(router, GROUP, "GET", "/outgoing/:userId");

/**
 * @swagger
 * /api/userfriendrequests/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a single friend request by _id
 *     tags: [UserFriendRequests]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/:id'), fusionAuth, controller.getRequestById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/userfriendrequests/{id}/approve/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Approve a friend request
 *     tags: [UserFriendRequests]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/:id/approve'), fusionAuth, controller.approveRequest);
credentialHint(router, GROUP, "POST", "/:id/approve");

/**
 * @swagger
 * /api/userfriendrequests/{id}/reject/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Reject a friend request
 *     tags: [UserFriendRequests]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/:id/reject'), fusionAuth, controller.rejectRequest);
credentialHint(router, GROUP, "POST", "/:id/reject");

/**
 * @swagger
 * /api/userfriendrequests/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a friend request
 *     tags: [UserFriendRequests]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/:id'), fusionAuth, controller.deleteRequest);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
