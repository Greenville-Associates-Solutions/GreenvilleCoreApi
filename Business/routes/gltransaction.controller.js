// Business/routes/gltransaction.controller.js — port of GLTransactionController's MapGLTransactionEndpoints, "/api/gltransactions".
const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../../middleware/validateParams");
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/gltransaction.controller");

router.param("id", objectIdParam);
const GROUP = "/api/gltransactions";

/**
 * @swagger
 * components:
 *   schemas:
 *     GLTransaction:
 *       type: object
 *       properties:
 *         _id: { type: string }
 *         year: { type: integer }
 *         month: { type: integer, minimum: 1, maximum: 12 }
 *         accountId: { type: string }
 *         subAccountId: { type: string, nullable: true }
 *         amount: { type: number, description: "Signed: positive increases the balance, negative decreases it" }
 *         description: { type: string }
 *         companyId: { type: string }
 *         companyName: { type: string }
 *         isChanged: { type: boolean, description: Stamped only by the update action }
 *         changeDate: { type: string, format: date-time, nullable: true }
 * /api/gltransactions/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all GL transactions (port of IGLTransactionService.GetAll)
 *     tags: [GLTransaction]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create a GL transaction, always posted clean (port of IGLTransactionService.Create)
 *     tags: [GLTransaction]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/GLTransaction' } } } }
 *     responses: { 200: { description: OK }, 400: { description: Bad request }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/gltransactions/update/{id}/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Edit an entry - the only way to edit one; always stamps isChanged/changeDate (port of IGLTransactionService.Update)
 *     tags: [GLTransaction]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/gltransactions/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a GL transaction by id (port of IGLTransactionService.GetById)
 *     tags: [GLTransaction]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a GL transaction (port of IGLTransactionService.Delete)
 *     tags: [GLTransaction]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 */
router.get(secure("/"), fusionAuth, controller.getAll);
credentialHint(router, GROUP, "GET", "/");
router.post(secure("/"), fusionAuth, controller.create);
credentialHint(router, GROUP, "POST", "/");
router.post(secure("/update/:id"), fusionAuth, controller.update);
credentialHint(router, GROUP, "POST", "/update/:id");
router.get(secure("/:id"), fusionAuth, controller.getById);
credentialHint(router, GROUP, "GET", "/:id");
router.delete(secure("/:id"), fusionAuth, controller.remove);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;

/**
 * @swagger
 * /api/gltransactions:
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
 * /api/gltransactions/update/{id}:
 *   post:
 *     summary: "POST credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - $ref: '#/components/parameters/MongoId'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/gltransactions/{id}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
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
