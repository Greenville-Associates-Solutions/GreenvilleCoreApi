const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const projectTeamController = require("../controllers/projectTeamController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/projectteam";

/**
 * @openapi
 * components:
 *   schemas:
 *     ProjectTeamMember:
 *       type: object
 *       required:
 *         - projectId
 *         - name
 *         - role
 *       properties:
 *         id:
 *           type: string
 *           description: Auto-generated MongoDB ObjectId
 *         projectId:
 *           type: string
 *           description: The 8-digit project id this member belongs to
 *         name:
 *           type: string
 *         email:
 *           type: string
 *         phone:
 *           type: string
 *         role:
 *           type: string
 *           enum: [developer, project-manager, stakeholder]
 *         type:
 *           type: string
 *           description: Stakeholder sub-type only (Marketing, Finance, HR, etc.)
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
 *       example:
 *         id: "67a1b2c3d4e5f6a7b8c9d0e1"
 *         projectId: "24200101"
 *         name: "Jordan Blake"
 *         email: "jordan.blake@example.com"
 *         phone: "555-010-2001"
 *         role: "project-manager"
 *         type: ""
 */

/**
 * @openapi
 * /projectteam/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all project team members
 *     tags:
 *       - ProjectTeam
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of team members (client filters by projectId)
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/ProjectTeamMember'
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, projectTeamController.getAllProjectTeamMembers);
credentialHint(router, GROUP, "GET", "/");

/**
 * @openapi
 * /projectteam/project/{projectId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get team members for a specific project
 *     tags:
 *       - ProjectTeam
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema:
 *           type: string
 *         description: Project ID
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Team members for the project
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/ProjectTeamMember'
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/project/:projectId"), fusionAuth, projectTeamController.getProjectTeamMembersByProject);
credentialHint(router, GROUP, "GET", "/project/:projectId");

/**
 * @openapi
 * /projectteam/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a team member by ID
 *     tags:
 *       - ProjectTeam
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Team member ID
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Team member found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ProjectTeamMember'
 *       404:
 *         description: Team member not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, projectTeamController.getProjectTeamMemberById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @openapi
 * /projectteam/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Add a team member to a project
 *     tags:
 *       - ProjectTeam
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProjectTeamMember'
 *     responses:
 *       201:
 *         description: Team member created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ProjectTeamMember'
 *       400:
 *         description: Invalid input
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, projectTeamController.createProjectTeamMember);
credentialHint(router, GROUP, "POST", "/");

/**
 * @openapi
 * /projectteam/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a team member
 *     tags:
 *       - ProjectTeam
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Team member ID
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProjectTeamMember'
 *     responses:
 *       200:
 *         description: Team member updated
 *       404:
 *         description: Team member not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, projectTeamController.updateProjectTeamMember);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @openapi
 * /projectteam/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Remove a team member
 *     tags:
 *       - ProjectTeam
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Team member ID
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Team member deleted
 *       404:
 *         description: Team member not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, projectTeamController.deleteProjectTeamMember);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
