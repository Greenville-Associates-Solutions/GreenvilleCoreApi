const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require("../controllers/cartController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/cart";

/**
 * @openapi
 * components:
 *   schemas:
 *     Cart:
 *       type: object
 *       required:
 *         - cartId
 *       properties:
 *         id:
 *           type: number
 *         cartId:
 *           type: number
 *         uid:
 *           type: string
 *         licenseId:
 *           type: number
 *         itemType:
 *           type: string
 *         itemDescription:
 *           type: string
 *         quantity:
 *           type: number
 *         unitPrice:
 *           type: number
 *         totalPrice:
 *           type: number
 *         dateAdded:
 *           type: string
 *         isCheckedOut:
 *           type: number
 *         paymentid:
 *           type: string
 *         bookinginfo:
 *           type: string
 *         licensename:
 *           type: string
 *         userid:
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
 *       example:
 *         id: 1
 *         cartId: 1001
 *         uid: "abc123"
 *         licenseId: 55
 *         itemType: "ticket"
 *         itemDescription: "General Admission"
 *         quantity: 2
 *         unitPrice: 25
 *         totalPrice: 50
 *         dateAdded: "2026-02-02"
 *         isCheckedOut: 0
 *         paymentid: "PAY123"
 *         bookinginfo: "N/A"
 *         licensename: "State License"
 *         userid: 42
 */

/**
 * @openapi
 * /cart/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all carts
 *     tags: [Cart]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of carts
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, controller.getAllCarts);
credentialHint(router, GROUP, "GET", "/");

/**
 * @openapi
 * /cart/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a cart by ID
 *     tags: [Cart]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Cart found
 *       404:
 *         description: Not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, controller.getCartById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @openapi
 * /cart/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a cart
 *     tags: [Cart]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Cart'
 *     responses:
 *       201:
 *         description: Created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, controller.createCart);
credentialHint(router, GROUP, "POST", "/");

/**
 * @openapi
 * /cart/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a cart
 *     tags: [Cart]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Cart'
 *     responses:
 *       200:
 *         description: Updated
 *       404:
 *         description: Not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, controller.updateCart);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @openapi
 * /cart/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a cart
 *     tags: [Cart]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Deleted
 *       404:
 *         description: Not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, controller.deleteCart);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
