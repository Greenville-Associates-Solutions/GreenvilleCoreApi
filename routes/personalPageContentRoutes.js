const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const personalPageContentController = require("../controllers/personalPageContentController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/personalpages";

/**
 * @openapi
 * components:
 *   schemas:
 *     PersonalPageContent:
 *       type: object
 *       required:
 *         - pageKey
 *         - data
 *       properties:
 *         id:
 *           type: string
 *           description: Auto-generated MongoDB ObjectId
 *         pageKey:
 *           type: string
 *           description: Page slug, e.g. "awards", "vitae", "usc"
 *         data:
 *           type: object
 *           description: Arbitrary page content — shape matches whatever that page component renders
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
 *         pageKey: "awards"
 *         data:
 *           name: "John S. Stritzinger"
 *           subtitle: "Global Tech Executive"
 *           description: "This section showcases the professional awards..."
 *           awards: []
 *         updatedBy: "john"
 */

/**
 * @openapi
 * /personalpages/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all personal page content records
 *     tags:
 *       - PersonalPages
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of personal page content records
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/PersonalPageContent'
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, personalPageContentController.getAllPersonalPageContent);
credentialHint(router, GROUP, "GET", "/");

/**
 * @openapi
 * /personalpages/{pageKey}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get one personal page's content by its slug
 *     tags:
 *       - PersonalPages
 *     parameters:
 *       - in: path
 *         name: pageKey
 *         required: true
 *         schema:
 *           type: string
 *         description: Page slug
 *         example: awards
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: The page's content
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PersonalPageContent'
 *       404:
 *         description: Page content not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:pageKey"), fusionAuth, personalPageContentController.getPersonalPageContentByKey);
credentialHint(router, GROUP, "GET", "/:pageKey");

/**
 * @openapi
 * /personalpages/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new personal page content record
 *     tags:
 *       - PersonalPages
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PersonalPageContent'
 *     responses:
 *       201:
 *         description: Personal page content created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PersonalPageContent'
 *       400:
 *         description: Invalid input
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, personalPageContentController.createPersonalPageContent);
credentialHint(router, GROUP, "POST", "/");

/**
 * @openapi
 * /personalpages/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a personal page content record
 *     tags:
 *       - PersonalPages
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Personal page content record ID
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PersonalPageContent'
 *     responses:
 *       200:
 *         description: Personal page content updated
 *       404:
 *         description: Personal page content not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, personalPageContentController.updatePersonalPageContent);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @openapi
 * /personalpages/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a personal page content record
 *     tags:
 *       - PersonalPages
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Personal page content record ID
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Personal page content deleted
 *       404:
 *         description: Personal page content not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, personalPageContentController.deletePersonalPageContent);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
