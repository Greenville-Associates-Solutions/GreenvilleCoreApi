const express = require("express");
const router = express.Router();
const ProjectController = require("../controllers/ProjectController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/projects";

/**
 * @swagger
 * components:
 *   schemas:
 *     Project:
 *       type: object
 *       required:
 *         - userid
 *         - instanceid
 *         - projectname
 *         - githubRepoUrl
 *       properties:
 *         userid:
 *           type: string
 *         projectid:
 *           type: string
 *         groupid:
 *           type: string
 *         instanceid:
 *           type: string
 *         projectname:
 *           type: string
 *         description:
 *           type: string
 *         projectowner:
 *           type: string
 *         githubRepoUrl:
 *           type: string
 *         githubPagesUrl:
 *           type: string
 *         hostingProviderName:
 *           type: string
 *         hostingProviderUrl:
 *           type: string
 *         account:
 *           type: string
 *         subaccount:
 *           type: string
 *         companyid:
 *           type: string
 *         mongoid:
 *           type: string
 *         logoUrl:
 *           type: string
 *         privacysetting:
 *           type: string
 *         permittedUsers:
 *          type: array
 *          description: List of User document IDs that can access this project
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
 * /api/projects/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new project
 *     tags: [Projects]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Project'
 *     responses:
 *       201:
 *         description: Project created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, ProjectController.createProject);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/projects/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all projects
 *     tags: [Projects]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of projects
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, ProjectController.getAllProjects);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/projects/user/{userid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get projects by user ID
 *     tags: [Projects]
 *     parameters:
 *       - in: path
 *         name: userid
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
router.get(secure("/user/:userid"), fusionAuth, ProjectController.getProjectsByUser);
credentialHint(router, GROUP, "GET", "/user/:userid");

/**
 * @swagger
 * /api/projects/instance/{instanceid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get projects by instance ID
 *     tags: [Projects]
 *     parameters:
 *       - in: path
 *         name: instanceid
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of projects for the instance
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/instance/:instanceid"), fusionAuth, ProjectController.getProjectsByInstance);
credentialHint(router, GROUP, "GET", "/instance/:instanceid");

/**
 * @swagger
 * /api/projects/{projectid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a project by projectid
 *     tags: [Projects]
 *     parameters:
 *       - in: path
 *         name: projectid
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Project data
 *       404:
 *         description: Project not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:projectid"), fusionAuth, ProjectController.getProjectById);
credentialHint(router, GROUP, "GET", "/:projectid");

/**
 * @swagger
 * /api/projects/{projectid}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a project by projectid
 *     tags: [Projects]
 *     parameters:
 *       - in: path
 *         name: projectid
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
 *             $ref: '#/components/schemas/Project'
 *     responses:
 *       200:
 *         description: Updated project
 *       404:
 *         description: Project not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:projectid"), fusionAuth, ProjectController.updateProject);
credentialHint(router, GROUP, "PUT", "/:projectid");

/**
 * @swagger
 * /api/projects/{projectid}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a project by projectid
 *     tags: [Projects]
 *     parameters:
 *       - in: path
 *         name: projectid
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Project deleted
 *       404:
 *         description: Project not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:projectid"), fusionAuth, ProjectController.deleteProject);
credentialHint(router, GROUP, "DELETE", "/:projectid");

/* ---------------------------------------------------------
   CRUD ROUTES USING CUSTOM mongoid FIELD
--------------------------------------------------------- */

/**
 * @swagger
 * /api/projects/mongo/{mongoid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a project by custom mongoid field
 *     tags: [Projects]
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
 *         description: Project data
 *       404:
 *         description: Project not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/mongo/:mongoid"), fusionAuth, ProjectController.getProjectByMongoId);
credentialHint(router, GROUP, "GET", "/mongo/:mongoid");

/**
 * @swagger
 * /api/projects/mongo/{mongoid}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a project by custom mongoid field
 *     tags: [Projects]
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
 *             $ref: '#/components/schemas/Project'
 *     responses:
 *       200:
 *         description: Updated project
 *       404:
 *         description: Project not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/mongo/:mongoid"), fusionAuth, ProjectController.updateProjectByMongoId);
credentialHint(router, GROUP, "PUT", "/mongo/:mongoid");

/**
 * @swagger
 * /api/projects/mongo/{mongoid}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a project by custom mongoid field
 *     tags: [Projects]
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
 *         description: Project deleted
 *       404:
 *         description: Project not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/mongo/:mongoid"), fusionAuth, ProjectController.deleteProjectByMongoId);
credentialHint(router, GROUP, "DELETE", "/mongo/:mongoid");

module.exports = router;

