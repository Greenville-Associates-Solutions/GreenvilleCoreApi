// Business/routes/customerholdings.controller.js — port of CustomerHoldingsEndpoints's MapCustomerHoldingsEndpoints, "/api/CustomerHoldings".
const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../../middleware/validateParams");
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/customerholdings.controller");

router.param("id", objectIdParam);
const GROUP = "/api/CustomerHoldings";

/**
 * @swagger
 * components:
 *   schemas:
 *     CustomerHoldings:
 *       type: object
 *       properties:
 *         _id: { type: string }
 *         customerId: { type: integer }
 *         portfolioName: { type: string, nullable: true }
 *         totalMarketValue: { type: number }
 *         totalCostBasis: { type: number }
 *         totalGainLoss: { type: number }
 *         assetCount: { type: integer }
 *         createdDate: { type: string, format: date-time }
 *         lastUpdated: { type: string, format: date-time, nullable: true }
 * /api/CustomerHoldings/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all customer holdings (port of CustomerHoldingsEndpoints GET /)
 *     tags: [CustomerHoldings]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create a customer holding (port of CustomerHoldingsEndpoints POST /)
 *     tags: [CustomerHoldings]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/CustomerHoldings' } } } }
 *     responses: { 201: { description: Created }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/CustomerHoldings/holding/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a customer holding by id (port of CustomerHoldingsEndpoints GET /holding/{id})
 *     tags: [CustomerHoldings]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/CustomerHoldings/customer/{customerId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get holdings for a customer id (port of CustomerHoldingsEndpoints GET /customer/{customerId})
 *     tags: [CustomerHoldings]
 *     parameters: [{ in: path, name: customerId, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/CustomerHoldings/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a customer holding, fields in the body are copied (port of CustomerHoldingsEndpoints PUT /{id})
 *     tags: [CustomerHoldings]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a customer holding (port of CustomerHoldingsEndpoints DELETE /{id})
 *     tags: [CustomerHoldings]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 */
router.get(secure("/"), fusionAuth, controller.getAll);
credentialHint(router, GROUP, "GET", "/");
router.post(secure("/"), fusionAuth, controller.create);
credentialHint(router, GROUP, "POST", "/");
router.get(secure("/holding/:id"), fusionAuth, controller.getById);
credentialHint(router, GROUP, "GET", "/holding/:id");
router.get(secure("/customer/:customerId"), fusionAuth, controller.getByCustomerId);
credentialHint(router, GROUP, "GET", "/customer/:customerId");
router.put(secure("/:id"), fusionAuth, controller.update);
credentialHint(router, GROUP, "PUT", "/:id");
router.delete(secure("/:id"), fusionAuth, controller.remove);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;

/**
 * @swagger
 * /api/CustomerHoldings:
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
 * /api/CustomerHoldings/holding/{id}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - $ref: '#/components/parameters/MongoId'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/CustomerHoldings/customer/{customerId}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - in: path
 *         name: customerId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/CustomerHoldings/{id}:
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
