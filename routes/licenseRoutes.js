const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const licenseController = require("../controllers/licenseController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/licenses";

/**
 * @swagger
 * components:
 *   schemas:
 *     License:
 *       type: object
 *       required:
 *         - licenseid
 *         - version
 *         - installdate
 *         - enddate
 *         - customerid
 *         - productid
 *         - description
 *         - releaseyear
 *       properties:
 *         id:
 *           type: string
 *         licenseid:
 *           type: string
 *         version:
 *           type: string
 *         installdate:
 *           type: string
 *         enddate:
 *           type: string
 *         customerid:
 *           type: string
 *         userid:
 *           type: string
 *         groupid:
 *           type: string
 *         mongoid:
 *           type: string
 *         productid:
 *           type: string
 *         description:
 *           type: string
 *         releaseyear:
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
 */

/**
 * @swagger
 * tags:
 *   - name: Licenses
 *     description: License management endpoints
 */

/**
 * @swagger
 * /licenses/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Licenses]
 *     summary: Get all licenses
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of licenses
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, licenseController.getLicenses);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /licenses/{apiusername}/{apipassword}/{token}:
 *   post:
 *     tags: [Licenses]
 *     summary: Create a new license
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/License'
 *     responses:
 *       201:
 *         description: License created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, licenseController.createLicense);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /licenses/user/{userid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Licenses]
 *     summary: Get licenses by user ID
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/user/:userid"), fusionAuth, licenseController.getLicensesByUser);
credentialHint(router, GROUP, "GET", "/user/:userid");

/**
 * @swagger
 * /licenses/customer/{customerid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Licenses]
 *     summary: Get licenses by customer ID
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/customer/:customerid"), fusionAuth, licenseController.getLicensesByCustomer);
credentialHint(router, GROUP, "GET", "/customer/:customerid");

/**
 * @swagger
 * /licenses/group/{groupid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Licenses]
 *     summary: Get licenses by group ID
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/group/:groupid"), fusionAuth, licenseController.getLicensesByGroup);
credentialHint(router, GROUP, "GET", "/group/:groupid");

/**
 * @swagger
 * /licenses/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Licenses]
 *     summary: Get a license by MongoDB _id
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, licenseController.getLicenseById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /licenses/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     tags: [Licenses]
 *     summary: Update a license by MongoDB _id
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, licenseController.updateLicense);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /licenses/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     tags: [Licenses]
 *     summary: Delete a license by MongoDB _id
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, licenseController.deleteLicense);
credentialHint(router, GROUP, "DELETE", "/:id");


// -----------------------------------------------------
// NEW MONGOID-BASED ROUTES
// -----------------------------------------------------

/**
 * @swagger
 * /licenses/mongo/{mongoid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Licenses]
 *     summary: Get all licenses by mongoid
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
 *         description: Licenses found
 *       404:
 *         description: No licenses found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/mongo/:mongoid"), fusionAuth, licenseController.getLicensesByMongoId);
credentialHint(router, GROUP, "GET", "/mongo/:mongoid");

/**
 * @swagger
 * /licenses/mongo/one/{mongoid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Licenses]
 *     summary: Get a single license by mongoid
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/mongo/one/:mongoid"), fusionAuth, licenseController.getLicenseByMongoId);
credentialHint(router, GROUP, "GET", "/mongo/one/:mongoid");

/**
 * @swagger
 * /licenses/mongo/{mongoid}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     tags: [Licenses]
 *     summary: Update a license by mongoid
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/mongo/:mongoid"), fusionAuth, licenseController.updateLicenseByMongoId);
credentialHint(router, GROUP, "PUT", "/mongo/:mongoid");

/**
 * @swagger
 * /licenses/mongo/{mongoid}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     tags: [Licenses]
 *     summary: Delete a license by mongoid
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/mongo/:mongoid"), fusionAuth, licenseController.deleteLicenseByMongoId);
credentialHint(router, GROUP, "DELETE", "/mongo/:mongoid");


module.exports = router;
