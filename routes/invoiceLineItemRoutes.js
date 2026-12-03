const express = require("express");
const router = express.Router();
const { objectIdParam, numberParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
router.param("invoiceId", numberParam);
const lineItemController = require("../controllers/invoiceLineItemController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/invoicelineitems";

/**
 * @swagger
 * components:
 *   schemas:
 *     InvoiceLineItem:
 *       type: object
 *       required:
 *         - invoiceId
 *         - productId
 *         - quantity
 *         - listCost
 *         - unitCost
 *       properties:
 *         invoiceId:
 *           type: number
 *         productId:
 *           type: string
 *         description:
 *           type: string
 *         quantity:
 *           type: number
 *         listCost:
 *           type: number
 *         unitCost:
 *           type: number
 *         discountAmount:
 *           type: number
 *         taxAmount:
 *           type: number
 *         lineSubtotal:
 *           type: number
 *         lineTotal:
 *           type: number
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *         InsertDate:
 *           type: string
 *           format: date-time
 *           description: Set once when the record is created
 *         LastUpdateDate:
 *           type: string
 *           format: date-time
 *           description: Refreshed on every update
 *         SoftDeleteDate:
 *           type: string
 *           format: date-time
 *           nullable: true
 *           description: Null until the record is soft-deleted
 */

/**
 * @swagger
 * /invoicelineitems/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Invoice Line Items]
 *     summary: Get all invoice line items
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of invoice line items
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: "#/components/schemas/InvoiceLineItem"
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, lineItemController.getLineItems);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /invoicelineitems/{apiusername}/{apipassword}/{token}:
 *   post:
 *     tags: [Invoice Line Items]
 *     summary: Create a new invoice line item
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/InvoiceLineItem"
 *     responses:
 *       201:
 *         description: Line item created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, lineItemController.createLineItem);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /invoicelineitems/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Invoice Line Items]
 *     summary: Get a line item by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Line item found
 *       404:
 *         description: Line item not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, lineItemController.getLineItemById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /invoicelineitems/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     tags: [Invoice Line Items]
 *     summary: Update a line item
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/InvoiceLineItem"
 *     responses:
 *       200:
 *         description: Line item updated
 *       404:
 *         description: Line item not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, lineItemController.updateLineItem);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /invoicelineitems/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     tags: [Invoice Line Items]
 *     summary: Delete a line item
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Line item deleted
 *       404:
 *         description: Line item not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, lineItemController.deleteLineItem);
credentialHint(router, GROUP, "DELETE", "/:id");

/**
 * @swagger
 * /invoicelineitems/invoice/{invoiceId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Invoice Line Items]
 *     summary: Get all line items for a specific invoice
 *     parameters:
 *       - in: path
 *         name: invoiceId
 *         required: true
 *         schema:
 *           type: number
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Line items for the invoice
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/invoice/:invoiceId"), fusionAuth, lineItemController.getLineItemsByInvoice);
credentialHint(router, GROUP, "GET", "/invoice/:invoiceId");

module.exports = router;
