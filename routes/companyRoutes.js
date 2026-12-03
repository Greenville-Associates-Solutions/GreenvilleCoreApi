const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const companyController = require("../controllers/companyController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/companies";

/**
 * @openapi
 * components:
 *   schemas:
 *     BusinessUnit:
 *       type: object
 *       required:
 *         - buid
 *         - buname
 *       properties:
 *         buid:
 *           type: string
 *         buname:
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
 *
 *     OrganizationUnit:
 *       type: object
 *       required:
 *         - ouid
 *         - ouname
 *       properties:
 *         ouid:
 *           type: string
 *         ouname:
 *           type: string
 *         businessunits:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/BusinessUnit'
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
 *
 *     Company:
 *       type: object
 *       required:
 *         - companyId
 *         - name
 *         - address1
 *         - city
 *         - state
 *         - zip
 *         - country
 *       properties:
 *         id:
 *           type: string
 *         companyId:
 *           type: string
 *         name:
 *           type: string
 *         address1:
 *           type: string
 *         address2:
 *           type: string
 *         city:
 *           type: string
 *         state:
 *           type: string
 *         zip:
 *           type: string
 *         country:
 *           type: string
 *         phone:
 *           type: string
 *         fax:
 *           type: string
 *         email:
 *           type: string
 *         tenantid:
 *           type: string
 *         organizationunits:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/OrganizationUnit'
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
 *         companyId: "COMP-001"
 *         name: "Wavecrest Technologies"
 *         address1: "123 Main Street"
 *         address2: "Suite 200"
 *         city: "Charlotte"
 *         state: "NC"
 *         zip: "28202"
 *         country: "USA"
 *         phone: "555-123-4567"
 *         fax: "555-987-6543"
 *         email: "info@wavecrest.com"
 *         tenantid: "72f988bf-86f1-41af-91ab-2d7cd011db47"
 *         organizationunits:
 *           - ouid: "OU-001"
 *             ouname: "North America Division"
 *             businessunits:
 *               - buid: "BU-100"
 *                 buname: "Fiber Services"
 *               - buid: "BU-200"
 *                 buname: "Wireless Services"
 *         createdAt: "2025-01-30T12:34:56.000Z"
 *         updatedAt: "2025-01-30T12:34:56.000Z"
 */

/**
 * @openapi
 * /companies/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all companies
 *     tags: [Companies]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of companies
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Company'
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, companyController.getAllCompanies);
credentialHint(router, GROUP, "GET", "/");

/**
 * @openapi
 * /companies/tenant/{tenantid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a company by tenant ID
 *     tags: [Companies]
 *     parameters:
 *       - in: path
 *         name: tenantid
 *         required: true
 *         schema:
 *           type: string
 *         description: Azure Entra tenant ID
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Company found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Company'
 *       404:
 *         description: Company not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(
  secure("/tenant/:tenantid"),
  fusionAuth,
  companyController.getCompanyByTenantId
);
credentialHint(router, GROUP, "GET", "/tenant/:tenantid");

/**
 * @openapi
 * /companies/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a company by MongoDB ID
 *     tags: [Companies]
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
 *         description: Company found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Company'
 *       404:
 *         description: Company not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, companyController.getCompanyById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @openapi
 * /companies/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new company
 *     tags: [Companies]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Company'
 *     responses:
 *       201:
 *         description: Company created successfully
 *       400:
 *         description: Invalid input
 *       409:
 *         description: companyId already exists
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, companyController.createCompany);
credentialHint(router, GROUP, "POST", "/");

/**
 * @openapi
 * /companies/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a company (including organization units and business units)
 *     tags: [Companies]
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
 *             $ref: '#/components/schemas/Company'
 *     responses:
 *       200:
 *         description: Company updated
 *       404:
 *         description: Company not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, companyController.updateCompany);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @openapi
 * /companies/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a company
 *     tags: [Companies]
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
 *         description: Company deleted
 *       404:
 *         description: Company not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, companyController.deleteCompany);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
