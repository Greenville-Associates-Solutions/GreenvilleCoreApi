// Security/routes/userdownloadlog.controller.js — port of Z15Downloadlogs.cs's MapUserDownloadLogEndpoints,
// "/api/UserDownloadLogs". Literal-prefixed GETs (failed, statistics, username/:x, application/:x, file/:x)
// are registered before the generic "/:id" GET so they aren't swallowed by the ObjectId param validator.
const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../../middleware/validateParams");
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/userdownloadlog.controller");

router.param("id", objectIdParam);
const GROUP = "/api/UserDownloadLogs";

/**
 * @swagger
 * components:
 *   schemas:
 *     UserDownloadLog:
 *       type: object
 *       properties:
 *         _id: { type: string }
 *         username: { type: string }
 *         uid: { type: number }
 *         userEmail: { type: string }
 *         fileName: { type: string }
 *         filePath: { type: string }
 *         fileSizeBytes: { type: number }
 *         contentType: { type: string }
 *         sourceApplication: { type: string }
 *         downloadMethod: { type: string }
 *         userIPAddress: { type: string }
 *         userLocation: { type: string }
 *         userAgent: { type: string }
 *         successful: { type: boolean }
 *         failureReason: { type: string }
 *         downloadDateTime: { type: string, format: date-time }
 * /api/UserDownloadLogs/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all download logs (port of IUserDownloadLogService09.GetAll09)
 *     tags: [UserDownloadLog]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Record a download (port of IUserDownloadLogService09.Create09)
 *     tags: [UserDownloadLog]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/UserDownloadLog' } } } }
 *     responses: { 201: { description: Created }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/UserDownloadLogs/username/{logUsername}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Download logs for one username (port of IUserDownloadLogService09.GetByUsername09)
 *     tags: [UserDownloadLog]
 *     parameters: [{ in: path, name: logUsername, required: true, schema: { type: string } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/UserDownloadLogs/application/{application}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Download logs for one source application (port of IUserDownloadLogService09.GetByApplication09)
 *     tags: [UserDownloadLog]
 *     parameters: [{ in: path, name: application, required: true, schema: { type: string } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/UserDownloadLogs/file/{fileName}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Download logs for one file name (port of IUserDownloadLogService09.GetByFile09)
 *     tags: [UserDownloadLog]
 *     parameters: [{ in: path, name: fileName, required: true, schema: { type: string } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/UserDownloadLogs/failed/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Every failed download (port of IUserDownloadLogService09.GetFailed09)
 *     tags: [UserDownloadLog]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/UserDownloadLogs/statistics/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Totals - downloads, successes, failures, bytes (port of IUserDownloadLogService09.GetStatistics09)
 *     tags: [UserDownloadLog]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: "{ totalDownloads, successfulDownloads, failedDownloads, totalBytesDownloaded }" }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/UserDownloadLogs/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a download log by id (port of IUserDownloadLogService09.GetById09)
 *     tags: [UserDownloadLog]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update a download log, fields in the body are copied (port of IUserDownloadLogService09.Update09)
 *     tags: [UserDownloadLog]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 204: { description: Updated }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a download log (port of IUserDownloadLogService09.Delete09)
 *     tags: [UserDownloadLog]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 204: { description: Deleted }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 */
router.get(secure("/"), fusionAuth, controller.getAll);
credentialHint(router, GROUP, "GET", "/");
router.get(secure("/username/:logUsername"), fusionAuth, controller.getByUsername);
credentialHint(router, GROUP, "GET", "/username/:logUsername");
router.get(secure("/application/:application"), fusionAuth, controller.getByApplication);
credentialHint(router, GROUP, "GET", "/application/:application");
router.get(secure("/file/:fileName"), fusionAuth, controller.getByFile);
credentialHint(router, GROUP, "GET", "/file/:fileName");
router.get(secure("/failed"), fusionAuth, controller.getFailed);
credentialHint(router, GROUP, "GET", "/failed");
router.get(secure("/statistics"), fusionAuth, controller.statistics);
credentialHint(router, GROUP, "GET", "/statistics");
router.get(secure("/:id"), fusionAuth, controller.getById);
credentialHint(router, GROUP, "GET", "/:id");
router.post(secure("/"), fusionAuth, controller.create);
credentialHint(router, GROUP, "POST", "/");
router.put(secure("/:id"), fusionAuth, controller.update);
credentialHint(router, GROUP, "PUT", "/:id");
router.delete(secure("/:id"), fusionAuth, controller.remove);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;

/**
 * @swagger
 * /api/UserDownloadLogs:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *   post:
 *     summary: "POST credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/UserDownloadLogs/username/{logUsername}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - in: path
 *         name: logUsername
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/UserDownloadLogs/application/{application}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - in: path
 *         name: application
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/UserDownloadLogs/file/{fileName}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - in: path
 *         name: fileName
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/UserDownloadLogs/failed:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/UserDownloadLogs/statistics:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/UserDownloadLogs/{id}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - $ref: '#/components/parameters/MongoId'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *   put:
 *     summary: "PUT credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - $ref: '#/components/parameters/MongoId'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *   delete:
 *     summary: "DELETE credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - $ref: '#/components/parameters/MongoId'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
