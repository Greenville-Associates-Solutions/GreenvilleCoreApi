// Business/routes/bankdeposit.controller.js — port of BankDepositController's MapBankDepositEndpoints, "/api/bankdeposit".
const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../../middleware/validateParams");
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const upload = require("../../middleware/upload");
const controller = require("../controllers/bankdeposit.controller");

router.param("id", objectIdParam);
const GROUP = "/api/bankdeposit";

/**
 * @swagger
 * components:
 *   schemas:
 *     BankDeposit:
 *       type: object
 *       properties:
 *         _id: { type: string }
 *         accountId: { type: string }
 *         accountName: { type: string }
 *         depositType: { type: string, description: "BranchCashCheck | StripeMerchantCC" }
 *         depositDate: { type: string, format: date-time }
 *         cashAmount: { type: number }
 *         blobUrl: { type: string }
 *         batchId: { type: string, nullable: true }
 *         notes: { type: string }
 *         companyId: { type: string }
 *         companyName: { type: string }
 * /api/bankdeposit/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all bank deposits (port of IBankDepositService.GetAll)
 *     tags: [BankDeposit]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create one deposit, no checks (port of IBankDepositService.Create)
 *     tags: [BankDeposit]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/BankDeposit' } } } }
 *     responses: { 200: { description: OK }, 400: { description: Bad request }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/bankdeposit/batch/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create the cash deposit plus up to 10 checks and one Batch row together (port of IBankDepositService.CreateBatch)
 *     tags: [BankDeposit]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { type: object, properties: { accountId: { type: string }, depositType: { type: string }, depositDate: { type: string, format: date-time }, cashAmount: { type: number }, notes: { type: string }, companyId: { type: string }, companyName: { type: string }, checks: { type: array, items: { type: object, properties: { checkNumber: { type: string }, payerName: { type: string }, customerBankAccountId: { type: string }, amount: { type: number } } } } } } } } }
 *     responses: { 200: { description: "{ deposit, checks, batch }" }, 400: { description: Bad request }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/bankdeposit/upload-deposit/{id}/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Archive the deposit slip PDF to Azure Blob Storage (port of IBankDepositService.UploadDeposit)
 *     tags: [BankDeposit]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { multipart/form-data: { schema: { type: object, properties: { file: { type: string, format: binary } } } } } }
 *     responses: { 200: { description: "{ url, fileName }" }, 400: { description: No file uploaded }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/bankdeposit/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a bank deposit by id (port of IBankDepositService.GetById)
 *     tags: [BankDeposit]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update a bank deposit, fields in the body are copied (port of IBankDepositService.Update)
 *     tags: [BankDeposit]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a bank deposit and its checks (port of IBankDepositService.Delete)
 *     tags: [BankDeposit]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 */
router.get(secure("/"), fusionAuth, controller.getAll);
credentialHint(router, GROUP, "GET", "/");
router.post(secure("/"), fusionAuth, controller.create);
credentialHint(router, GROUP, "POST", "/");
router.post(secure("/batch"), fusionAuth, controller.createBatch);
credentialHint(router, GROUP, "POST", "/batch");
router.post(secure("/upload-deposit/:id"), fusionAuth, upload.single, controller.uploadDeposit);
credentialHint(router, GROUP, "POST", "/upload-deposit/:id");
router.get(secure("/:id"), fusionAuth, controller.getById);
credentialHint(router, GROUP, "GET", "/:id");
router.put(secure("/:id"), fusionAuth, controller.update);
credentialHint(router, GROUP, "PUT", "/:id");
router.delete(secure("/:id"), fusionAuth, controller.remove);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;

/**
 * @swagger
 * /api/bankdeposit:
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
 * /api/bankdeposit/batch:
 *   post:
 *     summary: "POST credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/bankdeposit/upload-deposit/{id}:
 *   post:
 *     summary: "POST credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - $ref: '#/components/parameters/MongoId'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/bankdeposit/{id}:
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
