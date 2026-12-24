// Business/routes/systemstock.controller.js — port of SystemStocksEndpoints's MapSystemStocksEndpoints, "/api/SystemStocks".
// Note the C# source's "no credentials" hint URLs are literally wrong (fake "/admin/spirit/{token}" paths that
// don't match the real secured route shape) - credentialHint() here generates an accurate hint instead, same
// normalization already applied throughout this port.
const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../../middleware/validateParams");
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/systemstock.controller");

router.param("id", objectIdParam);
const GROUP = "/api/SystemStocks";

/**
 * @swagger
 * components:
 *   schemas:
 *     SystemStock:
 *       type: object
 *       description: "System-wide stock row - same per-year price/dividend shape as Allstock, plus exchange/source info."
 *       properties:
 *         _id: { type: string }
 *         ticker: { type: string }
 *         companyName: { type: string }
 *         source: { type: integer }
 *         country: { type: string }
 *         primaryExchange: { type: string }
 *         secondaryExchange: { type: string }
 * /api/SystemStocks/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all system stocks (port of SystemStocksEndpoints.GetAllSystemStocks)
 *     tags: [SystemStock]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/SystemStocks/bulk/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Bulk-insert system stocks (port of SystemStocksEndpoints.CreateSystemStocksBulk)
 *     tags: [SystemStock]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { type: array, items: { $ref: '#/components/schemas/SystemStock' } } } } }
 *     responses: { 201: { description: Created }, 400: { description: Bad request }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/SystemStocks/stock/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a system stock by id (port of SystemStocksEndpoints.GetSystemStockById)
 *     tags: [SystemStock]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/SystemStocks/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a system stock, only non-null supplied fields are copied (port of SystemStocksEndpoints.UpdateSystemStock)
 *     tags: [SystemStock]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a system stock (port of SystemStocksEndpoints.DeleteSystemStock)
 *     tags: [SystemStock]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 */
router.get(secure("/"), fusionAuth, controller.getAll);
credentialHint(router, GROUP, "GET", "/");
router.post(secure("/bulk"), fusionAuth, controller.createBulk);
credentialHint(router, GROUP, "POST", "/bulk");
router.get(secure("/stock/:id"), fusionAuth, controller.getById);
credentialHint(router, GROUP, "GET", "/stock/:id");
router.put(secure("/:id"), fusionAuth, controller.update);
credentialHint(router, GROUP, "PUT", "/:id");
router.delete(secure("/:id"), fusionAuth, controller.remove);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;

/**
 * @swagger
 * /api/SystemStocks:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/SystemStocks/bulk:
 *   post:
 *     summary: "POST credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/SystemStocks/stock/{id}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - $ref: '#/components/parameters/MongoId'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/SystemStocks/{id}:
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
