// routes/UserProjectRoutes.js
const express = require('express');
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const UserProjectController = require('../controllers/UserProjectController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/userprojects";

/**
 * @swagger
 * components:
 *   schemas:
 *     UserProject:
 *       type: object
 *       required:
 *         - userId
 *         - projectId
 *         - projectName
 *       properties:
 *         _id:
 *           type: string
 *           description: Auto-generated ID
 *         userId:
 *           type: string
 *           description: ID of the user
 *         projectId:
 *           type: string
 *           description: ID of the project
 *         description:
 *           type: string
 *           description: Desription of the project
 *         projectowner:
 *           type: string
 *           description: Owner of the project
 *         projectName:
 *           type: string
 *           description: Name of the project
 *         createdAt:
 *           type: string
 *         updatedAt:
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
 * /userprojects/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all user-project assignments
 *     tags: [UserProjects]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of all user-project records
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/'), fusionAuth, UserProjectController.getAllUserProjects);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /userprojects/{userId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all projects assigned to a specific user
 *     tags: [UserProjects]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of projects for the user
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/:userId'), fusionAuth, UserProjectController.getUserProjects);
credentialHint(router, GROUP, "GET", "/:userId");

/**
 * @swagger
 * /userprojects/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Assign a project to a user
 *     tags: [UserProjects]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserProject'
 *     responses:
 *       201:
 *         description: User project created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/'), fusionAuth, UserProjectController.createUserProject);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /userprojects/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a user-project assignment
 *     tags: [UserProjects]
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
 *         description: User project deleted
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/:id'), fusionAuth, UserProjectController.deleteUserProject);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
