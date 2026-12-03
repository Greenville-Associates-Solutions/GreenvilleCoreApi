const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require("../controllers/businessUnitController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/businessunits";

/**
 * @openapi
 * tags:
 *   name: BusinessUnits
 *   description: Business Units inside Organization Units
 */

/**
 * @openapi
 * components:
 *   schemas:
 *     BusinessUnit:
 *       type: object
 *       required:
 *         - buid
 *         - buname
 *         - orgunitid
 *         - companyid
 *       properties:
 *         _id:
 *           type: string
 *           description: MongoDB ObjectId
 *         buid:
 *           type: string
 *           description: Unique business unit identifier
 *         buname:
 *           type: string
 *           description: Business unit name
 *         orgunitid:
 *           type: string
 *           description: Reference to OrganizationUnit
 *         companyid:
 *           type: string
 *           description: Reference to Company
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
 * /api/businessunits/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [BusinessUnits]
 *     summary: Get all business units
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of business units
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/BusinessUnit'
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, controller.getAllBusinessUnits);
credentialHint(router, GROUP, "GET", "/");

/**
 * @openapi
 * /api/businessunits/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [BusinessUnits]
 *     summary: Get a business unit by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Business Unit ID
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Business unit found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BusinessUnit'
 *       404:
 *         description: Business unit not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, controller.getBusinessUnitById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @openapi
 * /api/businessunits/{apiusername}/{apipassword}/{token}:
 *   post:
 *     tags: [BusinessUnits]
 *     summary: Create a new business unit
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/BusinessUnit'
 *     responses:
 *       201:
 *         description: Business unit created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BusinessUnit'
 *       400:
 *         description: Validation error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, controller.createBusinessUnit);
credentialHint(router, GROUP, "POST", "/");

/**
 * @openapi
 * /api/businessunits/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     tags: [BusinessUnits]
 *     summary: Update a business unit
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Business Unit ID
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/BusinessUnit'
 *     responses:
 *       200:
 *         description: Business unit updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/BusinessUnit'
 *       404:
 *         description: Business unit not found
 *       400:
 *         description: Validation error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, controller.updateBusinessUnit);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @openapi
 * /api/businessunits/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     tags: [BusinessUnits]
 *     summary: Delete a business unit
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Business Unit ID
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Business unit deleted
 *       404:
 *         description: Business unit not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, controller.deleteBusinessUnit);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
