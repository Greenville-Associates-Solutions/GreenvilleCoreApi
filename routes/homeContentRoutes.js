const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const homeContentController = require("../controllers/homeContentController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/homecontent";

/**
 * @openapi
 * components:
 *   schemas:
 *     TileOverride:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *         description:
 *           type: string
 *     QuickLink:
 *       type: object
 *       required:
 *         - id
 *         - title
 *         - path
 *       properties:
 *         id:
 *           type: string
 *         title:
 *           type: string
 *         description:
 *           type: string
 *         path:
 *           type: string
 *         requiresLogin:
 *           type: boolean
 *           default: false
 *     HomeContent:
 *       type: object
 *       required:
 *         - installationId
 *       properties:
 *         id:
 *           type: string
 *           description: Auto-generated MongoDB ObjectId
 *         installationId:
 *           type: string
 *           description: Ties this record to installationdefault.conf's installationId
 *         heroImageUrl:
 *           type: string
 *           description: Path under /public/data/images deployed with the frontend repo
 *         myLinksOverrides:
 *           type: object
 *           additionalProperties:
 *             $ref: '#/components/schemas/TileOverride'
 *         corporateLinksOverrides:
 *           type: object
 *           additionalProperties:
 *             $ref: '#/components/schemas/TileOverride'
 *         quickLinks:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/QuickLink'
 *         updatedBy:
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
 *       example:
 *         id: "67a1b2c3d4e5f6a7b8c9d0e1"
 *         installationId: "usc242"
 *         heroImageUrl: "/data/images/hero-custom.jpg"
 *         myLinksOverrides:
 *           about:
 *             name: "About Me"
 *             description: "Learn more about who I am"
 *         corporateLinksOverrides: {}
 *         quickLinks:
 *           - id: "assignments"
 *             title: "Assignments"
 *             description: "View CSCE242 course assignments"
 *             path: "/assignments"
 *             requiresLogin: false
 *         updatedBy: "john"
 */

/**
 * @openapi
 * /homecontent/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all home content records
 *     tags:
 *       - HomeContent
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of home content records (client filters by installationId)
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/HomeContent'
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, homeContentController.getAllHomeContent);
credentialHint(router, GROUP, "GET", "/");

/**
 * @openapi
 * /homecontent/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a home content record by ID
 *     tags:
 *       - HomeContent
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Home content record ID
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Home content found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/HomeContent'
 *       404:
 *         description: Home content not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, homeContentController.getHomeContentById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @openapi
 * /homecontent/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new home content record
 *     tags:
 *       - HomeContent
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/HomeContent'
 *     responses:
 *       201:
 *         description: Home content created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/HomeContent'
 *       400:
 *         description: Invalid input
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, homeContentController.createHomeContent);
credentialHint(router, GROUP, "POST", "/");

/**
 * @openapi
 * /homecontent/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a home content record
 *     tags:
 *       - HomeContent
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Home content record ID
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/HomeContent'
 *     responses:
 *       200:
 *         description: Home content updated
 *       404:
 *         description: Home content not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, homeContentController.updateHomeContent);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @openapi
 * /homecontent/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a home content record
 *     tags:
 *       - HomeContent
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Home content record ID
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Home content deleted
 *       404:
 *         description: Home content not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, homeContentController.deleteHomeContent);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
