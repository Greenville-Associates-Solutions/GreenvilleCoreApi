const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require("../controllers/licenseLogController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/licenselogs";

/**
 * @swagger
 * tags:
 *   - name: LicenseLogs
 *     description: License log tracking endpoints
 */

/**
 * @swagger
 * /licenselogs/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [LicenseLogs]
 *     summary: Get all license logs
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of license logs
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, controller.getLicenseLogs);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /licenselogs/{apiusername}/{apipassword}/{token}:
 *   post:
 *     tags: [LicenseLogs]
 *     summary: Create a new license log entry
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       201:
 *         description: Log created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, controller.createLicenseLog);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /licenselogs/user/{userid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [LicenseLogs]
 *     summary: Get logs by user ID
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/user/:userid"), fusionAuth, controller.getLogsByUser);
credentialHint(router, GROUP, "GET", "/user/:userid");

/**
 * @swagger
 * /licenselogs/group/{groupid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [LicenseLogs]
 *     summary: Get logs by group ID
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/group/:groupid"), fusionAuth, controller.getLogsByGroup);
credentialHint(router, GROUP, "GET", "/group/:groupid");

/**
 * @swagger
 * /licenselogs/company/{companyid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [LicenseLogs]
 *     summary: Get logs by company ID
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/company/:companyid"), fusionAuth, controller.getLogsByCompany);
credentialHint(router, GROUP, "GET", "/company/:companyid");

/**
 * @swagger
 * /licenselogs/manager/{managerid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [LicenseLogs]
 *     summary: Get logs by manager ID
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/manager/:managerid"), fusionAuth, controller.getLogsByManager);
credentialHint(router, GROUP, "GET", "/manager/:managerid");

/**
 * @swagger
 * /licenselogs/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [LicenseLogs]
 *     summary: Get a log by MongoDB _id
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, controller.getLicenseLogById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /licenselogs/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     tags: [LicenseLogs]
 *     summary: Update a license log by MongoDB _id
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, controller.updateLicenseLog);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /licenselogs/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     tags: [LicenseLogs]
 *     summary: Delete a license log by MongoDB _id
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, controller.deleteLicenseLog);
credentialHint(router, GROUP, "DELETE", "/:id");


// ------------------------------------------------------
// NEW MONGOID CRUD ROUTES
// ------------------------------------------------------

/**
 * @swagger
 * /licenselogs/mongo/{mongoid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [LicenseLogs]
 *     summary: Get all logs by mongoid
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
 *         description: Logs found
 *       404:
 *         description: No logs found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/mongo/:mongoid"), fusionAuth, controller.getLicenseLogsByMongoId);
credentialHint(router, GROUP, "GET", "/mongo/:mongoid");

/**
 * @swagger
 * /licenselogs/mongo/one/{mongoid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [LicenseLogs]
 *     summary: Get a single log by mongoid
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/mongo/one/:mongoid"), fusionAuth, controller.getLicenseLogByMongoId);
credentialHint(router, GROUP, "GET", "/mongo/one/:mongoid");

/**
 * @swagger
 * /licenselogs/mongo/{mongoid}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     tags: [LicenseLogs]
 *     summary: Update a log by mongoid
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/mongo/:mongoid"), fusionAuth, controller.updateLicenseLogByMongoId);
credentialHint(router, GROUP, "PUT", "/mongo/:mongoid");

/**
 * @swagger
 * /licenselogs/mongo/{mongoid}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     tags: [LicenseLogs]
 *     summary: Delete a log by mongoid
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/mongo/:mongoid"), fusionAuth, controller.deleteLicenseLogByMongoId);
credentialHint(router, GROUP, "DELETE", "/mongo/:mongoid");


module.exports = router;

