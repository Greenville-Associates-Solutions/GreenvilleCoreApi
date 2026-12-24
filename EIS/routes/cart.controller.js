// EIS/routes/cart.controller.js — port of CartController's MapCartEndpoints, "/api/cart".
const express = require("express");
const router = express.Router();
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/cart.controller");

const GROUP = "/api/cart";

/**
 * @swagger
 * components:
 *   schemas:
 *     Cart:
 *       type: object
 *       properties:
 *         id: { type: integer }
 *         cartId: { type: integer, nullable: true }
 *         uid: { type: string, nullable: true }
 *         parkId: { type: integer, nullable: true }
 *         itemType: { type: string, nullable: true }
 *         itemDescription: { type: string, nullable: true }
 *         quantity: { type: integer, nullable: true }
 *         unitPrice: { type: integer, nullable: true }
 *         totalPrice: { type: integer, nullable: true }
 *         dateAdded: { type: string, format: date-time, nullable: true }
 *         isCheckedOut: { type: integer, nullable: true }
 *         paymentid: { type: string, nullable: true }
 *         bookinginfo: { type: string, nullable: true }
 *         totalcartitems: { type: integer, nullable: true }
 *         multipleitems: { type: integer, nullable: true }
 *         johnstotals: { type: integer, nullable: true }
 *         transactiontotal: { type: integer, nullable: true }
 *         parkname: { type: string, nullable: true }
 *         resStart: { type: string, format: date-time, nullable: true }
 *         resEnd: { type: string, format: date-time, nullable: true }
 *         adults: { type: integer, nullable: true }
 *         children: { type: integer, nullable: true }
 *         tentsites: { type: integer, nullable: true }
 *         parkGuid: { type: string, nullable: true }
 *         possource: { type: string, nullable: true }
 *         userid: { type: integer, nullable: true }
 * /api/cart/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all Cart records (port of CartController GET /)
 *     tags: [Cart]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create a Cart record (port of CartController POST /)
 *     tags: [Cart]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/Cart' } } } }
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/cart/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a Cart record by id (port of CartController GET /{id})
 *     tags: [Cart]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update a Cart record, fields in the body are copied (port of CartController PUT /{id})
 *     tags: [Cart]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a Cart record (port of CartController DELETE /{id})
 *     tags: [Cart]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 */
router.get(secure("/"), fusionAuth, controller.getAll);
credentialHint(router, GROUP, "GET", "/");
router.post(secure("/"), fusionAuth, controller.create);
credentialHint(router, GROUP, "POST", "/");
router.get(secure("/:id"), fusionAuth, controller.getById);
credentialHint(router, GROUP, "GET", "/:id");
router.put(secure("/:id"), fusionAuth, controller.update);
credentialHint(router, GROUP, "PUT", "/:id");
router.delete(secure("/:id"), fusionAuth, controller.remove);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;

/**
 * @swagger
 * /api/cart:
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
 * /api/cart/{id}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *   put:
 *     summary: "PUT credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *   delete:
 *     summary: "DELETE credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
