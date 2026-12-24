// Business/routes/investmentproposal.controller.js — port of InvestmentProposalEndpoints's MapInvestmentProposalEndpoints, "/api/InvestmentProposals".
const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../../middleware/validateParams");
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/investmentproposal.controller");

router.param("id", objectIdParam);
router.param("analystId", objectIdParam);
const GROUP = "/api/InvestmentProposals";

/**
 * @swagger
 * components:
 *   schemas:
 *     InvestmentProposal:
 *       type: object
 *       properties:
 *         id: { type: string }
 *         customerId: { type: integer }
 *         analystId: { type: string }
 *         status: { type: string, default: Draft }
 *         targetInvestment: { type: number }
 *         analystNotes: { type: string, nullable: true }
 *         customerDecisionNotes: { type: string, nullable: true }
 *         createdAt: { type: string, format: date-time }
 *         submittedAt: { type: string, format: date-time, nullable: true }
 *         acceptedAt: { type: string, format: date-time, nullable: true }
 *         rejectedAt: { type: string, format: date-time, nullable: true }
 *         ordersCreatedAt: { type: string, format: date-time, nullable: true }
 *         version: { type: integer }
 *         stocks: { type: array, items: { $ref: '#/components/schemas/InvestmentProposalStock' } }
 * /api/InvestmentProposals/help/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: List this controller's endpoints (port of InvestmentProposalEndpoints GET /help)
 *     tags: [InvestmentProposal]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/InvestmentProposals/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all investment proposals with stocks, newest first (port of InvestmentProposalEndpoints GET /)
 *     tags: [InvestmentProposal]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create an investment proposal, optionally with its stocks array (port of InvestmentProposalEndpoints POST /)
 *     tags: [InvestmentProposal]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/InvestmentProposal' } } } }
 *     responses: { 201: { description: Created }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/InvestmentProposals/customer/{customerId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get proposals for a customer id (port of InvestmentProposalEndpoints GET /customer/{customerId})
 *     tags: [InvestmentProposal]
 *     parameters: [{ in: path, name: customerId, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/InvestmentProposals/analyst/{analystId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get proposals for an analyst (port of InvestmentProposalEndpoints GET /analyst/{analystId})
 *     tags: [InvestmentProposal]
 *     parameters: [{ in: path, name: analystId, required: true, schema: { type: string } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/InvestmentProposals/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get an investment proposal by id, with stocks (port of InvestmentProposalEndpoints GET /{id})
 *     tags: [InvestmentProposal]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update a proposal's own fields only, fields in the body are copied; optional version check returns 409 on mismatch (port of InvestmentProposalEndpoints PUT /{id})
 *     tags: [InvestmentProposal]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 409: { description: Version conflict }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete an investment proposal and its stocks (port of InvestmentProposalEndpoints DELETE /{id})
 *     tags: [InvestmentProposal]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 */
router.get(secure("/help"), fusionAuth, controller.help);
credentialHint(router, GROUP, "GET", "/help");
router.get(secure("/"), fusionAuth, controller.getAll);
credentialHint(router, GROUP, "GET", "/");
router.post(secure("/"), fusionAuth, controller.create);
credentialHint(router, GROUP, "POST", "/");
router.get(secure("/customer/:customerId"), fusionAuth, controller.getByCustomer);
credentialHint(router, GROUP, "GET", "/customer/:customerId");
router.get(secure("/analyst/:analystId"), fusionAuth, controller.getByAnalyst);
credentialHint(router, GROUP, "GET", "/analyst/:analystId");
router.get(secure("/:id"), fusionAuth, controller.getById);
credentialHint(router, GROUP, "GET", "/:id");
router.put(secure("/:id"), fusionAuth, controller.update);
credentialHint(router, GROUP, "PUT", "/:id");
router.delete(secure("/:id"), fusionAuth, controller.remove);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;

/**
 * @swagger
 * /api/InvestmentProposals/help:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/InvestmentProposals:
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
 * /api/InvestmentProposals/customer/{customerId}:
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
 * /api/InvestmentProposals/analyst/{analystId}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - in: path
 *         name: analystId
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/InvestmentProposals/{id}:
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
