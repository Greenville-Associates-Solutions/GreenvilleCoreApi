// Business/routes/salesinvoiceline.controller.js — port of SalesInvoiceLineController's MapSalesInvoiceLineEndpoints, "/api/salesinvoiceline".
const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../../middleware/validateParams");
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/salesinvoiceline.controller");

router.param("id", objectIdParam);
const GROUP = "/api/salesinvoiceline";

/**
 * @swagger
 * components:
 *   schemas:
 *     SalesInvoiceLine:
 *       type: object
 *       properties:
 *         _id: { type: string }
 *         salesInvoiceId: { type: string }
 *         productId: { type: string, description: "ConsultingProduct not yet ported on this side" }
 *         productName: { type: string }
 *         quantity: { type: number }
 *         unitPrice: { type: number }
 *         extendedPrice: { type: number, description: "Server-computed: quantity * unitPrice" }
 *         notes: { type: string }
 * /api/salesinvoiceline/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all sales invoice lines (port of ISalesInvoiceLineService.GetAll)
 *     tags: [SalesInvoiceLine]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create a line item, refused if the invoice is already posted (port of ISalesInvoiceLineService.Create)
 *     tags: [SalesInvoiceLine]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/SalesInvoiceLine' } } } }
 *     responses: { 200: { description: OK }, 400: { description: Bad request or already posted }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/salesinvoiceline/by-invoice/{salesInvoiceId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Every line item on one invoice (port of ISalesInvoiceLineService.GetByInvoice)
 *     tags: [SalesInvoiceLine]
 *     parameters: [{ in: path, name: salesInvoiceId, required: true, schema: { type: string } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/salesinvoiceline/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a sales invoice line by id (port of ISalesInvoiceLineService.GetById)
 *     tags: [SalesInvoiceLine]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update a line item, refused if the invoice is already posted (port of ISalesInvoiceLineService.Update)
 *     tags: [SalesInvoiceLine]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 400: { description: Already posted }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a line item, refused if the invoice is already posted (port of ISalesInvoiceLineService.Delete)
 *     tags: [SalesInvoiceLine]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 400: { description: Already posted }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 */
router.get(secure("/"), fusionAuth, controller.getAll);
credentialHint(router, GROUP, "GET", "/");
router.post(secure("/"), fusionAuth, controller.create);
credentialHint(router, GROUP, "POST", "/");
router.get(secure("/by-invoice/:salesInvoiceId"), fusionAuth, controller.getByInvoice);
credentialHint(router, GROUP, "GET", "/by-invoice/:salesInvoiceId");
router.get(secure("/:id"), fusionAuth, controller.getById);
credentialHint(router, GROUP, "GET", "/:id");
router.put(secure("/:id"), fusionAuth, controller.update);
credentialHint(router, GROUP, "PUT", "/:id");
router.delete(secure("/:id"), fusionAuth, controller.remove);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;

/**
 * @swagger
 * /api/salesinvoiceline:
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
 * /api/salesinvoiceline/by-invoice/{salesInvoiceId}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - in: path
 *         name: salesInvoiceId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/salesinvoiceline/{id}:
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
