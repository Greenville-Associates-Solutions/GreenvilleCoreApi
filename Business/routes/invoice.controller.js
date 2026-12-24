// Business/routes/invoice.controller.js — port of InvoiceController's MapInvoiceEndpoints, "/api/invoice".
const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../../middleware/validateParams");
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/invoice.controller");

router.param("id", objectIdParam);
const GROUP = "/api/invoice";

/**
 * @swagger
 * components:
 *   schemas:
 *     Invoice:
 *       type: object
 *       properties:
 *         _id: { type: string }
 *         customerKey: { type: string }
 *         customerId: { type: string, nullable: true }
 *         customerName: { type: string }
 *         periodStart: { type: string, format: date-time }
 *         periodEnd: { type: string, format: date-time }
 *         currency: { type: string }
 *         totalAmount: { type: number }
 *         linesJson: { type: string }
 *         pdfBlobUrl: { type: string }
 *         generatedDate: { type: string, format: date-time }
 *         companyId: { type: string }
 *         companyName: { type: string }
 *         glTransactionId: { type: string, nullable: true }
 * /api/invoice/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all invoices (port of IInvoiceService.GetAll)
 *     tags: [Invoice]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/invoice/customer/{key}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Every invoice for one customer key (port of IInvoiceService.GetByCustomer)
 *     tags: [Invoice]
 *     parameters: [{ in: path, name: key, required: true, schema: { type: string } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/invoice/generate/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Render the invoice PDF from the lines the browser computed, upload it, record the row and post the GL entry (port of IInvoiceService.Generate)
 *     tags: [Invoice]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { type: object, properties: { customerKey: { type: string }, customerId: { type: string }, customerName: { type: string }, billTo: { type: array, items: { type: string } }, periodStart: { type: string, format: date-time }, periodEnd: { type: string, format: date-time }, currency: { type: string }, totalAmount: { type: number }, lines: { type: array, items: { type: object } }, companyId: { type: string }, companyName: { type: string } } } } } }
 *     responses: { 200: { description: OK, content: { application/json: { schema: { $ref: '#/components/schemas/Invoice' } } } }, 400: { description: Bad request }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/invoice/{id}/pdf/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Download the invoice PDF, proxied through the API so the blob container doesn't need to be public (port of IInvoiceService.Download)
 *     tags: [Invoice]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: "application/pdf" }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/invoice/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get an invoice by id (port of IInvoiceService.GetById)
 *     tags: [Invoice]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete an invoice, also removes its PDF from blob storage (port of IInvoiceService.Delete)
 *     tags: [Invoice]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 */
router.get(secure("/"), fusionAuth, controller.getAll);
credentialHint(router, GROUP, "GET", "/");
router.get(secure("/customer/:key"), fusionAuth, controller.getByCustomer);
credentialHint(router, GROUP, "GET", "/customer/:key");
router.post(secure("/generate"), fusionAuth, controller.generate);
credentialHint(router, GROUP, "POST", "/generate");
router.get(secure("/:id/pdf"), fusionAuth, controller.downloadPdf);
credentialHint(router, GROUP, "GET", "/:id/pdf");
router.get(secure("/:id"), fusionAuth, controller.getById);
credentialHint(router, GROUP, "GET", "/:id");
router.delete(secure("/:id"), fusionAuth, controller.remove);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;

/**
 * @swagger
 * /api/invoice:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/invoice/customer/{key}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - in: path
 *         name: key
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/invoice/generate:
 *   post:
 *     summary: "POST credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/invoice/{id}/pdf:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - $ref: '#/components/parameters/MongoId'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/invoice/{id}:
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
