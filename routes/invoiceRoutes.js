const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const invoiceController = require("../controllers/invoiceController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/invoices";

/**
 * @swagger
 * components:
 *   schemas:
 *     Invoice:
 *       type: object
 *       required:
 *         - invoiceId
 *         - customerId
 *         - accountId
 *         - subAccountId
 *         - invoiceDate
 *       properties:
 *         invoiceId:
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
 *         invoiceDate:
 *           type: string
 *           format: date-time
 *         dueDate:
 *           type: string
 *           format: date-time
 *         status:
 *           type: string
 *           enum: [draft, open, paid, void]
 *         notes:
 *           type: string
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
 * /invoices/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Invoices]
 *     summary: Get all invoices
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of invoices
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: "#/components/schemas/Invoice"
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, invoiceController.getInvoices);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /invoices/{apiusername}/{apipassword}/{token}:
 *   post:
 *     tags: [Invoices]
 *     summary: Create a new invoice
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/Invoice"
 *     responses:
 *       201:
 *         description: Invoice created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, invoiceController.createInvoice);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /invoices/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Invoices]
 *     summary: Get an invoice by ID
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
 *         description: Invoice found
 *       404:
 *         description: Invoice not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, invoiceController.getInvoiceById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /invoices/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     tags: [Invoices]
 *     summary: Update an invoice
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
 *             $ref: "#/components/schemas/Invoice"
 *     responses:
 *       200:
 *         description: Invoice updated
 *       404:
 *         description: Invoice not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, invoiceController.updateInvoice);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /invoices/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     tags: [Invoices]
 *     summary: Delete an invoice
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
 *         description: Invoice deleted
 *       404:
 *         description: Invoice not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, invoiceController.deleteInvoice);
credentialHint(router, GROUP, "DELETE", "/:id");

/**
 * @swagger
 * /invoices/customer/{customerId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Invoices]
 *     summary: Get invoices by customer ID
 *     parameters:
 *       - in: path
 *         name: customerId
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Invoices for the customer
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/customer/:customerId"), fusionAuth, invoiceController.getInvoicesByCustomer);
credentialHint(router, GROUP, "GET", "/customer/:customerId");

module.exports = router;
