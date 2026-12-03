const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);

const {
  createCase,
  getCases,
  getCaseById,
  getCaseByNumber,
  updateCase,
  deleteCase,
  approveCase,
  rejectCase,
} = require("../controllers/caseController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
// Replaces the previous "security: bearerAuth" swagger annotation below, which documented a bearer
// token requirement that caseController.js never actually enforced.
const GROUP = "/api/cases";

/**
 * @swagger
 * tags:
 *   name: Cases
 *   description: Investigative Case Management APIs
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Case:
 *       type: object
 *       required:
 *         - casenumber
 *         - userid
 *         - companyid
 *       properties:
 *         _id:
 *           type: string
 *           description: MongoDB ObjectId
 *         casenumber:
 *           type: string
 *           example: 25-001234
 *         casetype:
 *           type: string
 *           example: criminal
 *         userid:
 *           type: string
 *           example: john.smith@agency.gov
 *         managerid:
 *           type: string
 *           example: sgt.jones@agency.gov
 *         srmanagerid:
 *           type: string
 *           example: captain.brown@agency.gov
 *         companyid:
 *           type: string
 *           example: GPD001
 *         status:
 *           type: string
 *           enum:
 *             - open
 *             - under_investigation
 *             - closed
 *             - referred_to_da
 *         offensetype:
 *           type: string
 *           example: Burglary
 *         incidentdate:
 *           type: string
 *           format: date-time
 *         reportdate:
 *           type: string
 *           format: date-time
 *         location:
 *           type: string
 *           example: 123 Main Street, Greenville SC
 *         latitude:
 *           type: number
 *           example: 34.8526
 *         longitude:
 *           type: number
 *           example: -82.3940
 *         vmsurl:
 *           type: string
 *           description: Link to Video Management System repository
 *           example: https://vms.agency.gov/cases/25-001234
 *         azurebloburl:
 *           type: string
 *           description: Direct Azure Blob URL when evidence is stored outside VMS
 *           example: https://storageaccount.blob.core.windows.net/evidence/bodycam.mp4
 *         approvalstatus:
 *           type: string
 *           enum:
 *             - pending
 *             - approved
 *             - rejected
 *         approvedat:
 *           type: string
 *           format: date-time
 *         srapprovedat:
 *           type: string
 *           format: date-time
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
 * /api/cases/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new case
 *     tags: [Cases]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Case'
 *     responses:
 *       201:
 *         description: Case created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, createCase);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/cases/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all cases
 *     tags: [Cases]
 *     parameters:
 *       - in: query
 *         name: companyid
 *         schema:
 *           type: string
 *       - in: query
 *         name: userid
 *         schema:
 *           type: string
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of cases
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, getCases);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/cases/number/{casenumber}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get case by case number
 *     tags: [Cases]
 *     parameters:
 *       - in: path
 *         name: casenumber
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Case found
 *       404:
 *         description: Case not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/number/:casenumber"), fusionAuth, getCaseByNumber);
credentialHint(router, GROUP, "GET", "/number/:casenumber");

/**
 * @swagger
 * /api/cases/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get case by MongoDB ID
 *     tags: [Cases]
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
 *         description: Case found
 *       404:
 *         description: Case not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, getCaseById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/cases/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update an existing case
 *     tags: [Cases]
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
 *             $ref: '#/components/schemas/Case'
 *     responses:
 *       200:
 *         description: Case updated
 *       404:
 *         description: Case not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, updateCase);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /api/cases/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a case
 *     tags: [Cases]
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
 *         description: Case deleted
 *       404:
 *         description: Case not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, deleteCase);
credentialHint(router, GROUP, "DELETE", "/:id");

/**
 * @swagger
 * /api/cases/{id}/approve/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Approve a case
 *     tags: [Cases]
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
 *         description: Case approved
 *       404:
 *         description: Case not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id/approve"), fusionAuth, approveCase);
credentialHint(router, GROUP, "PUT", "/:id/approve");

/**
 * @swagger
 * /api/cases/{id}/reject/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Reject a case
 *     tags: [Cases]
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
 *         description: Case rejected
 *       404:
 *         description: Case not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id/reject"), fusionAuth, rejectCase);
credentialHint(router, GROUP, "PUT", "/:id/reject");

module.exports = router;
