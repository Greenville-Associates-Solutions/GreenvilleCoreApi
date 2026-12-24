// Business/routes/investmentproposalstock.controller.js — port of InvestmentProposalStockEndpoints's MapInvestmentProposalStockEndpoints, "/api/InvestmentProposalStocks".
const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../../middleware/validateParams");
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/investmentproposalstock.controller");

router.param("id", objectIdParam);
router.param("proposalId", objectIdParam);
const GROUP = "/api/InvestmentProposalStocks";

/**
 * @swagger
 * components:
 *   schemas:
 *     InvestmentProposalStock:
 *       type: object
 *       properties:
 *         id: { type: string }
 *         investmentProposalId: { type: string }
 *         ticker: { type: string }
 *         companyName: { type: string, nullable: true }
 *         targetInvestment: { type: number }
 *         proposedQuantity: { type: number, nullable: true }
 *         referencePrice: { type: number, nullable: true }
 *         referencePriceAt: { type: string, format: date-time, nullable: true }
 *         analystRationale: { type: string, nullable: true }
 * /api/InvestmentProposalStocks/help/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: List this controller's endpoints (port of InvestmentProposalStockEndpoints GET /help)
 *     tags: [InvestmentProposalStock]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/InvestmentProposalStocks/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all investment proposal stocks (port of InvestmentProposalStockEndpoints GET /)
 *     tags: [InvestmentProposalStock]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create a proposal stock; 400 if its InvestmentProposalId does not exist (port of InvestmentProposalStockEndpoints POST /)
 *     tags: [InvestmentProposalStock]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/InvestmentProposalStock' } } } }
 *     responses: { 201: { description: Created }, 400: { description: Bad request }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/InvestmentProposalStocks/bulk/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Bulk-create proposal stocks; 400 if any InvestmentProposalId does not exist (port of InvestmentProposalStockEndpoints POST /bulk)
 *     tags: [InvestmentProposalStock]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { type: array, items: { $ref: '#/components/schemas/InvestmentProposalStock' } } } } }
 *     responses: { 200: { description: OK }, 400: { description: Bad request }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/InvestmentProposalStocks/proposal/{proposalId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get stocks for a proposal, ordered by ticker (port of InvestmentProposalStockEndpoints GET /proposal/{proposalId})
 *     tags: [InvestmentProposalStock]
 *     parameters: [{ in: path, name: proposalId, required: true, schema: { type: string } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/InvestmentProposalStocks/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a proposal stock by id (port of InvestmentProposalStockEndpoints GET /{id})
 *     tags: [InvestmentProposalStock]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update a proposal stock, fields in the body are copied (port of InvestmentProposalStockEndpoints PUT /{id})
 *     tags: [InvestmentProposalStock]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 400: { description: Bad request }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a proposal stock (port of InvestmentProposalStockEndpoints DELETE /{id})
 *     tags: [InvestmentProposalStock]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 */
router.get(secure("/help"), fusionAuth, controller.help);
credentialHint(router, GROUP, "GET", "/help");
router.get(secure("/"), fusionAuth, controller.getAll);
credentialHint(router, GROUP, "GET", "/");
router.post(secure("/"), fusionAuth, controller.create);
credentialHint(router, GROUP, "POST", "/");
router.post(secure("/bulk"), fusionAuth, controller.createBulk);
credentialHint(router, GROUP, "POST", "/bulk");
router.get(secure("/proposal/:proposalId"), fusionAuth, controller.getByProposal);
credentialHint(router, GROUP, "GET", "/proposal/:proposalId");
router.get(secure("/:id"), fusionAuth, controller.getById);
credentialHint(router, GROUP, "GET", "/:id");
router.put(secure("/:id"), fusionAuth, controller.update);
credentialHint(router, GROUP, "PUT", "/:id");
router.delete(secure("/:id"), fusionAuth, controller.remove);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;

/**
 * @swagger
 * /api/InvestmentProposalStocks/help:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/InvestmentProposalStocks:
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
 * /api/InvestmentProposalStocks/bulk:
 *   post:
 *     summary: "POST credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/InvestmentProposalStocks/proposal/{proposalId}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - in: path
 *         name: proposalId
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/InvestmentProposalStocks/{id}:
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
