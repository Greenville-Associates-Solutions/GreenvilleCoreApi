const express = require("express");
const router = express.Router();
const { numberParam, objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
router.param("userId", numberParam);
router.param("groupId", numberParam);
const userGroupController = require("../controllers/userGroupController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/usergroups";

/**
 * @swagger
 * tags:
 *   name: UserGroups
 *   description: Manage user-group relationships
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     UserGroup:
 *       type: object
 *       required:
 *         - userId
 *         - groupId
 *       properties:
 *         _id:
 *           type: string
 *           description: MongoDB ObjectId
 *         userId:
 *           type: integer
 *         groupId:
 *           type: integer
 *         role:
 *           type: string
 *           default: member
 *         status:
 *           type: string
 *           default: active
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
 * /usergroups/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new UserGroup entry
 *     tags: [UserGroups]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserGroup'
 *     responses:
 *       201:
 *         description: UserGroup created successfully
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, userGroupController.createUserGroup);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /usergroups/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all UserGroup entries
 *     tags: [UserGroups]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of UserGroups
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, userGroupController.getAllUserGroups);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /usergroups/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a UserGroup by ID
 *     tags: [UserGroups]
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
 *         description: UserGroup found
 *       404:
 *         description: UserGroup not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, userGroupController.getUserGroupById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /usergroups/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a UserGroup entry
 *     tags: [UserGroups]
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
 *             $ref: '#/components/schemas/UserGroup'
 *     responses:
 *       200:
 *         description: UserGroup updated
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, userGroupController.updateUserGroup);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /usergroups/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a UserGroup entry
 *     tags: [UserGroups]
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
 *         description: UserGroup deleted
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, userGroupController.deleteUserGroup);
credentialHint(router, GROUP, "DELETE", "/:id");

/**
 * @swagger
 * /usergroups/user/{userId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all groups for a specific user
 *     tags: [UserGroups]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: integer
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of groups for the user
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/user/:userId"), fusionAuth, userGroupController.getGroupsByUser);
credentialHint(router, GROUP, "GET", "/user/:userId");

/**
 * @swagger
 * /usergroups/group/{groupId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all users in a specific group
 *     tags: [UserGroups]
 *     parameters:
 *       - in: path
 *         name: groupId
 *         required: true
 *         schema:
 *           type: integer
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of users in the group
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/group/:groupId"), fusionAuth, userGroupController.getUsersByGroup);
credentialHint(router, GROUP, "GET", "/group/:groupId");

module.exports = router;
