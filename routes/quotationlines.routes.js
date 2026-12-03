// routes/quotationlines.routes.js
const express = require("express");
const router = express.Router();
const { numberParam, objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
router.param("quotationId", numberParam);
const controller = require("../controllers/quotationlines.controller");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/quotationlines";

/**
 * @swagger
 * tags:
 *   name: QuotationLines
 *   description: Quotation line item API
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     QuotationLine:
 *       type: object
 *       properties:
 *         quotationId:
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
 *         salespersonId:
 *           type: string
 *         customerId:
 *           type: string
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
 * /quotationlines/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a quotation line item
 *     tags: [QuotationLines]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/QuotationLine'
 *     responses:
 *       201:
 *         description: Line item created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, controller.createQuotationLine);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /quotationlines/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all quotation line items
 *     tags: [QuotationLines]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of all line items
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, controller.getAllQuotationLines);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /quotationlines/quotation/{quotationId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all line items for a quotation
 *     tags: [QuotationLines]
 *     parameters:
 *       - in: path
 *         name: quotationId
 *         required: true
 *         schema:
 *           type: number
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of line items for the quotation
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/quotation/:quotationId"), fusionAuth, controller.getLinesByQuotationId);
credentialHint(router, GROUP, "GET", "/quotation/:quotationId");

/**
 * @swagger
 * /quotationlines/user/{userId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get quotation line items by user/customer ID
 *     tags: [QuotationLines]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Line items for the user
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/user/:userId"), fusionAuth, controller.getLinesByUserId);
credentialHint(router, GROUP, "GET", "/user/:userId");

/**
 * @swagger
 * /quotationlines/sales/{salesId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get quotation line items by salesperson ID
 *     tags: [QuotationLines]
 *     parameters:
 *       - in: path
 *         name: salesId
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Line items for the salesperson
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/sales/:salesId"), fusionAuth, controller.getLinesBySalespersonId);
credentialHint(router, GROUP, "GET", "/sales/:salesId");

/**
 * @swagger
 * /quotationlines/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a quotation line item by ID
 *     tags: [QuotationLines]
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
router.get(secure("/:id"), fusionAuth, controller.getQuotationLineById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /quotationlines/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a quotation line item
 *     tags: [QuotationLines]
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
 *             $ref: '#/components/schemas/QuotationLine'
 *     responses:
 *       200:
 *         description: Line item updated
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, controller.updateQuotationLine);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /quotationlines/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a quotation line item
 *     tags: [QuotationLines]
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
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, controller.deleteQuotationLine);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
