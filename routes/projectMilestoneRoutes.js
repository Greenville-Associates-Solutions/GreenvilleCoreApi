const express = require("express");
const router = express.Router();
const { numberParam, objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
router.param("projectId", numberParam);
router.param("userId", numberParam);
const controller = require("../controllers/projectMilestoneController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/projectmilestones";

/**
 * @swagger
 * tags:
 *   name: ProjectMilestones
 *   description: Manage project milestones
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     ProjectMilestone:
 *       type: object
 *       required:
 *         - projectId
 *         - title
 *       properties:
 *         _id:
 *           type: string
 *           description: MongoDB ObjectId
 *         projectId:
 *           type: integer
 *         title:
 *           type: string
 *         description:
 *           type: string
 *         dueDate:
 *           type: string
 *           format: date-time
 *         completed:
 *           type: boolean
 *         completedAt:
 *           type: string
 *           format: date-time
 *         assignedTo:
 *           type: integer
 *         status:
 *           type: string
 *           enum: [pending, in-progress, completed, delayed]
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
 * /projectmilestones/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new milestone
 *     tags: [ProjectMilestones]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProjectMilestone'
 *     responses:
 *       201:
 *         description: Milestone created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, controller.createMilestone);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /projectmilestones/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all milestones
 *     tags: [ProjectMilestones]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of milestones
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, controller.getAllMilestones);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /projectmilestones/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get milestone by ID
 *     tags: [ProjectMilestones]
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
 *         description: Milestone found
 *       404:
 *         description: Not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, controller.getMilestoneById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /projectmilestones/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a milestone
 *     tags: [ProjectMilestones]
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
 *             $ref: '#/components/schemas/ProjectMilestone'
 *     responses:
 *       200:
 *         description: Milestone updated
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, controller.updateMilestone);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /projectmilestones/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a milestone
 *     tags: [ProjectMilestones]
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
 *         description: Milestone deleted
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, controller.deleteMilestone);
credentialHint(router, GROUP, "DELETE", "/:id");

/**
 * @swagger
 * /projectmilestones/project/{projectId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get milestones for a project
 *     tags: [ProjectMilestones]
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema:
 *           type: integer
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Milestones for the project
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/project/:projectId"), fusionAuth, controller.getMilestonesByProject);
credentialHint(router, GROUP, "GET", "/project/:projectId");

/**
 * @swagger
 * /projectmilestones/user/{userId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get milestones assigned to a user
 *     tags: [ProjectMilestones]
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
 *         description: Milestones assigned to the user
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/user/:userId"), fusionAuth, controller.getMilestonesByUser);
credentialHint(router, GROUP, "GET", "/user/:userId");

module.exports = router;
