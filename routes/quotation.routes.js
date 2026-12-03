// routes/quotation.routes.js
const express = require("express");
const router = express.Router();
const { numberParam } = require("../middleware/validateParams");
router.param("id", numberParam);
const controller = require("../controllers/quotation.controller");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/quotation";

/**
 * @swagger
 * tags:
 *   name: Quotations
 *   description: Quotation management API
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     QuotationHeader:
 *       type: object
 *       properties:
 *         quotationId:
 *           type: number
 *         customerId:
 *           type: string
 *         accountId:
 *           type: string
 *         subAccountId:
 *           type: string
 *         billToAddress1:
 *           type: string
 *         billToAddress2:
 *           type: string
 *         billToCity:
 *           type: string
 *         billToState:
 *           type: string
 *         billToPostalZip:
 *           type: string
 *         billToCountry:
 *           type: string
 *         shipToAddress1:
 *           type: string
 *         shipToAddress2:
 *           type: string
 *         shipToCity:
 *           type: string
 *         shipToState:
 *           type: string
 *         shipToPostalZip:
 *           type: string
 *         shipToCountry:
 *           type: string
 *         subtotal:
 *           type: number
 *         taxTotal:
 *           type: number
 *         discountTotal:
 *           type: number
 *         grandTotal:
 *           type: number
 *         quotationDate:
 *           type: string
 *           format: date-time
 *         expiryDate:
 *           type: string
 *           format: date-time
 *         status:
 *           type: string
 *         notes:
 *           type: string
 *         salespersonId:
 *           type: string
 *         managerId:
 *           type: string
 *         businessUnit:
 *           type: string
 *         region:
 *           type: string
 *         branch:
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
 *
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
 *
 *     CreateQuotationRequest:
 *       type: object
 *       properties:
 *         quotationId:
 *           type: number
 *         header:
 *           $ref: '#/components/schemas/QuotationHeader'
 *         items:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/QuotationLine'
 */

/**
 * @swagger
 * /quotation/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new quotation
 *     tags: [Quotations]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateQuotationRequest'
 *     responses:
 *       201:
 *         description: Quotation created successfully
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, controller.createQuotation);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /quotation/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all quotations
 *     tags: [Quotations]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of quotations
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, controller.getQuotations);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /quotation/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a quotation by ID
 *     tags: [Quotations]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: number
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Quotation found
 *       404:
 *         description: Quotation not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, controller.getQuotationById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /quotation/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a quotation
 *     tags: [Quotations]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: number
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/QuotationHeader'
 *     responses:
 *       200:
 *         description: Quotation updated
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, controller.updateQuotation);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /quotation/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a quotation
 *     tags: [Quotations]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: number
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Quotation deleted
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, controller.deleteQuotation);
credentialHint(router, GROUP, "DELETE", "/:id");

/**
 * @swagger
 * /quotation/user/{userId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get quotations by customer/user ID
 *     tags: [Quotations]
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
 *         description: Quotations for the user
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/user/:userId"), fusionAuth, controller.getQuotationsByUserId);
credentialHint(router, GROUP, "GET", "/user/:userId");

/**
 * @swagger
 * /quotation/sales/{salesId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get quotations by salesperson ID
 *     tags: [Quotations]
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
 *         description: Quotations for the salesperson
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/sales/:salesId"), fusionAuth, controller.getQuotationsBySalespersonId);
credentialHint(router, GROUP, "GET", "/sales/:salesId");

/**
 * @swagger
 * /quotation/{id}/accept/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Accept a quotation and generate an invoice
 *     tags: [Quotations]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: number
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Quotation accepted
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/:id/accept"), fusionAuth, controller.acceptQuotation);
credentialHint(router, GROUP, "POST", "/:id/accept");

module.exports = router;
