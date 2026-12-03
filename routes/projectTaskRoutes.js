const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require("../controllers/ProjectTasksController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/projecttasks";

/**
 * @swagger
 * tags:
 *   name: ProjectTasks
 *   description: API for managing project tasks
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     ProjectTask:
 *       type: object
 *       required:
 *         - name
 *       properties:
 *         name:
 *           type: string
 *         description:
 *           type: string
 *         url:
 *           type: string
 *         projectId:
 *           type: string
 *         customerId:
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
 *       example:
 *         name: "Design Homepage"
 *         description: "Create wireframes and mockups"
 *         url: "https://example.com/task"
 *         projectId: "P123"
 *         customerId: "C456"
 */

/**
 * @swagger
 * /projecttasks/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all project tasks
 *     tags: [ProjectTasks]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of project tasks
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/ProjectTask'
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, controller.getProjectTasks);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /projecttasks/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a project task by ID
 *     tags: [ProjectTasks]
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
 *         description: A single project task
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ProjectTask'
 *       404:
 *         description: Task not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, controller.getProjectTaskById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /projecttasks/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new project task
 *     tags: [ProjectTasks]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProjectTask'
 *     responses:
 *       201:
 *         description: Project task created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, controller.createProjectTask);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /projecttasks/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a project task
 *     tags: [ProjectTasks]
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
 *             $ref: '#/components/schemas/ProjectTask'
 *     responses:
 *       200:
 *         description: Project task updated
 *       404:
 *         description: Task not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, controller.updateProjectTask);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /projecttasks/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a project task
 *     tags: [ProjectTasks]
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
 *         description: Project task deleted
 *       404:
 *         description: Task not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, controller.deleteProjectTask);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
