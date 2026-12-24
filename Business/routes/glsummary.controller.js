// Business/routes/glsummary.controller.js — port of GLSummaryController's MapGLSummaryEndpoints, "/api/glsummary".
const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../../middleware/validateParams");
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/glsummary.controller");

router.param("id", objectIdParam);
const GROUP = "/api/glsummary";

/**
 * @swagger
 * components:
 *   schemas:
 *     GLSummary:
 *       type: object
 *       properties:
 *         _id: { type: string }
 *         year: { type: integer }
 *         accountId: { type: string }
 *         subAccountId: { type: string, nullable: true }
 *         jan: { type: number }
 *         feb: { type: number }
 *         mar: { type: number }
 *         apr: { type: number }
 *         may: { type: number }
 *         jun: { type: number }
 *         jul: { type: number }
 *         aug: { type: number }
 *         sep: { type: number }
 *         oct: { type: number }
 *         nov: { type: number }
 *         dec: { type: number }
 *         q1: { type: number, nullable: true, description: Server-computed only, via close }
 *         q2: { type: number, nullable: true }
 *         q3: { type: number, nullable: true }
 *         q4: { type: number, nullable: true }
 *         annual: { type: number, nullable: true }
 *         companyId: { type: string }
 *         companyName: { type: string }
 * /api/glsummary/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all GL summary rows (port of IGLSummaryService.GetAll)
 *     tags: [GLSummary]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create a GL summary row for a year/account/sub-account (port of IGLSummaryService.Create)
 *     tags: [GLSummary]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/GLSummary' } } } }
 *     responses: { 200: { description: OK }, 400: { description: Bad request }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/glsummary/close/{id}/{period}/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Close a quarter or the year, summing its months/quarters into the rollup (15-day wait enforced) (port of IGLSummaryService.Close)
 *     tags: [GLSummary]
 *     parameters: [$ref: '#/components/parameters/MongoId', { in: path, name: period, required: true, schema: { type: string, enum: [q1, q2, q3, q4, annual] } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 400: { description: Bad request }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/glsummary/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a GL summary row by id (port of IGLSummaryService.GetById)
 *     tags: [GLSummary]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update a GL summary row; a locked (closed) month is refused (port of IGLSummaryService.Update)
 *     tags: [GLSummary]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 400: { description: Bad request }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a GL summary row (port of IGLSummaryService.Delete)
 *     tags: [GLSummary]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 */
router.get(secure("/"), fusionAuth, controller.getAll);
credentialHint(router, GROUP, "GET", "/");
router.post(secure("/"), fusionAuth, controller.create);
credentialHint(router, GROUP, "POST", "/");
router.post(secure("/close/:id/:period"), fusionAuth, controller.close);
credentialHint(router, GROUP, "POST", "/close/:id/:period");
router.get(secure("/:id"), fusionAuth, controller.getById);
credentialHint(router, GROUP, "GET", "/:id");
router.put(secure("/:id"), fusionAuth, controller.update);
credentialHint(router, GROUP, "PUT", "/:id");
router.delete(secure("/:id"), fusionAuth, controller.remove);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;

/**
 * @swagger
 * /api/glsummary:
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
 * /api/glsummary/close/{id}/{period}:
 *   post:
 *     summary: "POST credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - $ref: '#/components/parameters/MongoId'
 *       - in: path
 *         name: period
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/glsummary/{id}:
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
