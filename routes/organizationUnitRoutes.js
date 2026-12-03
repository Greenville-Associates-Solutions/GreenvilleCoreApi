const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require("../controllers/organizationUnitController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/organizationunits";

/**
 * @openapi
 * tags:
 *   name: OrganizationUnits
 *   description: Company Organization Units
 */

/**
 * @openapi
 * components:
 *   schemas:
 *     OrganizationUnit:
 *       type: object
 *       required:
 *         - ouid
 *         - ouname
 *         - companyid
 *       properties:
 *         _id:
 *           type: string
 *           description: MongoDB ObjectId
 *         ouid:
 *           type: string
 *           description: Unique identifier for the organization unit
 *         ouname:
 *           type: string
 *           description: Name of the organization unit
 *         companyid:
 *           type: string
 *           description: Reference to the parent company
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
 * @openapi
 * /api/organizationunits/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [OrganizationUnits]
 *     summary: Get all organization units
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of organization units
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/OrganizationUnit'
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, controller.getAllOrganizationUnits);
credentialHint(router, GROUP, "GET", "/");

/**
 * @openapi
 * /api/organizationunits/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [OrganizationUnits]
 *     summary: Get an organization unit by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Organization Unit ID
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Organization unit found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/OrganizationUnit'
 *       404:
 *         description: Organization unit not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, controller.getOrganizationUnitById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @openapi
 * /api/organizationunits/{apiusername}/{apipassword}/{token}:
 *   post:
 *     tags: [OrganizationUnits]
 *     summary: Create a new organization unit
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/OrganizationUnit'
 *     responses:
 *       201:
 *         description: Organization unit created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/OrganizationUnit'
 *       400:
 *         description: Validation error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, controller.createOrganizationUnit);
credentialHint(router, GROUP, "POST", "/");

/**
 * @openapi
 * /api/organizationunits/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     tags: [OrganizationUnits]
 *     summary: Update an organization unit
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Organization Unit ID
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/OrganizationUnit'
 *     responses:
 *       200:
 *         description: Organization unit updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/OrganizationUnit'
 *       404:
 *         description: Organization unit not found
 *       400:
 *         description: Validation error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, controller.updateOrganizationUnit);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @openapi
 * /api/organizationunits/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     tags: [OrganizationUnits]
 *     summary: Delete an organization unit
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Organization Unit ID
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Organization unit deleted
 *       404:
 *         description: Organization unit not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, controller.deleteOrganizationUnit);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
