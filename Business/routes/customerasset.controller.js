// Business/routes/customerasset.controller.js — port of CustomerAssetsEndpoints's MapCustomerAssetsEndpoints, "/api/CustomerAssets".
const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../../middleware/validateParams");
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/customerasset.controller");

router.param("id", objectIdParam);
router.param("customerHoldingsId", objectIdParam);
const GROUP = "/api/CustomerAssets";

/**
 * @swagger
 * components:
 *   schemas:
 *     CustomerAsset:
 *       type: object
 *       properties:
 *         _id: { type: string }
 *         customerHoldingId: { type: string }
 *         ticker: { type: string }
 *         securityName: { type: string, nullable: true }
 *         assetType: { type: string }
 *         totalShares: { type: number }
 *         purchasePrice: { type: number }
 *         currentPrice: { type: number, nullable: true }
 *         costBasis: { type: number }
 *         currentValue: { type: number, nullable: true }
 *         gainLoss: { type: number, nullable: true }
 *         orderType: { type: string, nullable: true }
 *         purchaseDate: { type: string, format: date-time }
 *         transactionDate: { type: string, format: date-time }
 *         createdDate: { type: string, format: date-time }
 * /api/CustomerAssets/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all customer assets (port of CustomerAssetsEndpoints GET /)
 *     tags: [CustomerAsset]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create a customer asset (port of CustomerAssetsEndpoints POST /)
 *     tags: [CustomerAsset]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/CustomerAsset' } } } }
 *     responses: { 201: { description: Created }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/CustomerAssets/asset/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a customer asset by id (port of CustomerAssetsEndpoints GET /asset/{id})
 *     tags: [CustomerAsset]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/CustomerAssets/holding/{customerHoldingsId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get assets for a customer holding, newest transaction first (port of CustomerAssetsEndpoints GET /holding/{customerHoldingsId})
 *     tags: [CustomerAsset]
 *     parameters: [{ in: path, name: customerHoldingsId, required: true, schema: { type: string } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/CustomerAssets/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a customer asset, fields in the body are copied (port of CustomerAssetsEndpoints PUT /{id})
 *     tags: [CustomerAsset]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a customer asset (port of CustomerAssetsEndpoints DELETE /{id})
 *     tags: [CustomerAsset]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 */
router.get(secure("/"), fusionAuth, controller.getAll);
credentialHint(router, GROUP, "GET", "/");
router.post(secure("/"), fusionAuth, controller.create);
credentialHint(router, GROUP, "POST", "/");
router.get(secure("/asset/:id"), fusionAuth, controller.getById);
credentialHint(router, GROUP, "GET", "/asset/:id");
router.get(secure("/holding/:customerHoldingsId"), fusionAuth, controller.getByHoldingId);
credentialHint(router, GROUP, "GET", "/holding/:customerHoldingsId");
router.put(secure("/:id"), fusionAuth, controller.update);
credentialHint(router, GROUP, "PUT", "/:id");
router.delete(secure("/:id"), fusionAuth, controller.remove);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;

/**
 * @swagger
 * /api/CustomerAssets:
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
 * /api/CustomerAssets/asset/{id}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - $ref: '#/components/parameters/MongoId'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/CustomerAssets/holding/{customerHoldingsId}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - in: path
 *         name: customerHoldingsId
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/CustomerAssets/{id}:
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
