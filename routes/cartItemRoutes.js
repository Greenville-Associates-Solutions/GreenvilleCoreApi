const express = require("express");
const router = express.Router();
const { numberParam, objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
router.param("cartid", numberParam);
const controller = require("../controllers/cartItemController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/cartitems";

/**
 * @openapi
 * components:
 *   schemas:
 *     CartItem:
 *       type: object
 *       required:
 *         - cartid
 *       properties:
 *         id:
 *           type: number
 *         cartid:
 *           type: number
 *         itemvendor:
 *           type: string
 *         itemdescription:
 *           type: string
 *         itemqty:
 *           type: number
 *         itemtotals:
 *           type: number
 *         productid:
 *           type: string
 *         productname:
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
 *         cartid: 1001
 *         itemvendor: "VendorX"
 *         itemdescription: "Camping Tent"
 *         itemqty: 1
 *         itemtotals: 99.99
 *         productid: "P123"
 *         productname: "Tent"
 *         userid: 42
 */

/**
 * @openapi
 * /cartitems/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all cart items
 *     tags: [CartItem]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of cart items
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, controller.getAllCartItems);
credentialHint(router, GROUP, "GET", "/");

/**
 * @openapi
 * /cartitems/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a cart item by ID
 *     tags: [CartItem]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Cart item found
 *       404:
 *         description: Not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, controller.getCartItemById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @openapi
 * /cartitems/cart/{cartid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all items for a specific cart
 *     tags: [CartItem]
 *     parameters:
 *       - in: path
 *         name: cartid
 *         required: true
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of items for the cart
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/cart/:cartid"), fusionAuth, controller.getCartItemsByCartId);
credentialHint(router, GROUP, "GET", "/cart/:cartid");

/**
 * @openapi
 * /cartitems/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a cart item
 *     tags: [CartItem]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CartItem'
 *     responses:
 *       201:
 *         description: Created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, controller.createCartItem);
credentialHint(router, GROUP, "POST", "/");

/**
 * @openapi
 * /cartitems/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a cart item
 *     tags: [CartItem]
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
 *             $ref: '#/components/schemas/CartItem'
 *     responses:
 *       200:
 *         description: Updated
 *       404:
 *         description: Not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, controller.updateCartItem);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @openapi
 * /cartitems/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a cart item
 *     tags: [CartItem]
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
router.delete(secure("/:id"), fusionAuth, controller.deleteCartItem);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
