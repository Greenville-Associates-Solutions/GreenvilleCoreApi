// Business/routes/tradeorder.controller.js — port of TradeOrdersEndpoints's MapTradeOrdersEndpoints, "/api/TradeOrders".
const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../../middleware/validateParams");
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/tradeorder.controller");

router.param("id", objectIdParam);
const GROUP = "/api/TradeOrders";

/**
 * @swagger
 * components:
 *   schemas:
 *     TradeOrder:
 *       type: object
 *       properties:
 *         _id: { type: string }
 *         portfolioId: { type: string }
 *         portfolioStockId: { type: string }
 *         traderId: { type: string }
 *         quantity: { type: number }
 *         executionPrice: { type: number }
 *         executedAt: { type: string, format: date-time }
 *         orderType: { type: string }
 *         userId: { type: string, nullable: true }
 *         instance: { type: string, nullable: true }
 *         region: { type: string, nullable: true }
 *         company: { type: string, nullable: true }
 *         investmentProposalId: { type: string, nullable: true }
 *         investmentProposalStockId: { type: string, nullable: true }
 *         statusField: { type: string, default: Pending }
 *         requestedInvestment: { type: number, nullable: true }
 * /api/TradeOrders/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all trade orders (port of TradeOrdersEndpoints GET /)
 *     tags: [TradeOrder]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create a trade order (port of TradeOrdersEndpoints POST /)
 *     tags: [TradeOrder]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/TradeOrder' } } } }
 *     responses: { 201: { description: Created }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/TradeOrders/order/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a trade order by id (port of TradeOrdersEndpoints GET /order/{id})
 *     tags: [TradeOrder]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/TradeOrders/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a trade order, fields in the body are copied (port of TradeOrdersEndpoints PUT /{id})
 *     tags: [TradeOrder]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a trade order (port of TradeOrdersEndpoints DELETE /{id})
 *     tags: [TradeOrder]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 */
router.get(secure("/"), fusionAuth, controller.getAll);
credentialHint(router, GROUP, "GET", "/");
router.post(secure("/"), fusionAuth, controller.create);
credentialHint(router, GROUP, "POST", "/");
router.get(secure("/order/:id"), fusionAuth, controller.getById);
credentialHint(router, GROUP, "GET", "/order/:id");
router.put(secure("/:id"), fusionAuth, controller.update);
credentialHint(router, GROUP, "PUT", "/:id");
router.delete(secure("/:id"), fusionAuth, controller.remove);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;

/**
 * @swagger
 * /api/TradeOrders:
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
 * /api/TradeOrders/order/{id}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - $ref: '#/components/parameters/MongoId'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/TradeOrders/{id}:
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
