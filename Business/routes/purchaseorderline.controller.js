// Business/routes/purchaseorderline.controller.js — port of PurchaseOrderLineController's MapPurchaseOrderLineEndpoints, "/api/purchaseorderline".
const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../../middleware/validateParams");
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/purchaseorderline.controller");

router.param("id", objectIdParam);
const GROUP = "/api/purchaseorderline";

/**
 * @swagger
 * components:
 *   schemas:
 *     PurchaseOrderLine:
 *       type: object
 *       properties:
 *         _id: { type: string }
 *         purchaseOrderId: { type: string }
 *         gInventoryId: { type: string, nullable: true, description: "GInventory lives in GemControllers' own domain, not yet ported" }
 *         inventoryItemId: { type: string }
 *         description: { type: string }
 *         quantity: { type: number }
 *         unitCost: { type: number }
 *         extendedCost: { type: number, description: "Server-computed: quantity * unitCost" }
 *         notes: { type: string }
 * /api/purchaseorderline/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all purchase order lines (port of IPurchaseOrderLineService.GetAll)
 *     tags: [PurchaseOrderLine]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create a line item, recalculates the parent order's totalAmount (port of IPurchaseOrderLineService.Create)
 *     tags: [PurchaseOrderLine]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/PurchaseOrderLine' } } } }
 *     responses: { 200: { description: OK }, 400: { description: Bad request }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/purchaseorderline/by-order/{purchaseOrderId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Every line item on one order (port of IPurchaseOrderLineService.GetByOrder)
 *     tags: [PurchaseOrderLine]
 *     parameters: [{ in: path, name: purchaseOrderId, required: true, schema: { type: string } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/purchaseorderline/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a purchase order line by id (port of IPurchaseOrderLineService.GetById)
 *     tags: [PurchaseOrderLine]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update a line item, recalculates the parent order's totalAmount (port of IPurchaseOrderLineService.Update)
 *     tags: [PurchaseOrderLine]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a line item, recalculates the parent order's totalAmount (port of IPurchaseOrderLineService.Delete)
 *     tags: [PurchaseOrderLine]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 */
router.get(secure("/"), fusionAuth, controller.getAll);
credentialHint(router, GROUP, "GET", "/");
router.post(secure("/"), fusionAuth, controller.create);
credentialHint(router, GROUP, "POST", "/");
router.get(secure("/by-order/:purchaseOrderId"), fusionAuth, controller.getByOrder);
credentialHint(router, GROUP, "GET", "/by-order/:purchaseOrderId");
router.get(secure("/:id"), fusionAuth, controller.getById);
credentialHint(router, GROUP, "GET", "/:id");
router.put(secure("/:id"), fusionAuth, controller.update);
credentialHint(router, GROUP, "PUT", "/:id");
router.delete(secure("/:id"), fusionAuth, controller.remove);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;

/**
 * @swagger
 * /api/purchaseorderline:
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
 * /api/purchaseorderline/by-order/{purchaseOrderId}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - in: path
 *         name: purchaseOrderId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/purchaseorderline/{id}:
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
