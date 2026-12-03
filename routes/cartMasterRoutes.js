const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require("../controllers/cartMasterController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/cartmaster";

/**
 * @openapi
 * components:
 *   schemas:
 *     CartMaster:
 *       type: object
 *       required:
 *         - userId
 *       properties:
 *         id:
 *           type: number
 *         userId:
 *           type: number
 *         cartsCount:
 *           type: number
 *         cartsCancelled:
 *           type: number
 *         cartsActive:
 *           type: number
 *         cartsActiveList:
 *           type: string
 *         loyaltyid:
 *           type: string
 *         loyaltyvendor:
 *           type: string
 *         useridstring:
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
 *       example:
 *         id: 1
 *         userId: 42
 *         cartsCount: 5
 *         cartsCancelled: 1
 *         cartsActive: 2
 *         cartsActiveList: "12,14"
 *         loyaltyid: "ABC123"
 *         loyaltyvendor: "VendorX"
 *         useridstring: "42"
 */

/**
 * @openapi
 * /cartmaster/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all CartMaster records
 *     tags: [CartMaster]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of CartMaster entries
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, controller.getAllCartMasters);
credentialHint(router, GROUP, "GET", "/");

/**
 * @openapi
 * /cartmaster/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a CartMaster by ID
 *     tags: [CartMaster]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: CartMaster found
 *       404:
 *         description: Not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, controller.getCartMasterById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @openapi
 * /cartmaster/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a CartMaster entry
 *     tags: [CartMaster]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CartMaster'
 *     responses:
 *       201:
 *         description: Created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, controller.createCartMaster);
credentialHint(router, GROUP, "POST", "/");

/**
 * @openapi
 * /cartmaster/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a CartMaster entry
 *     tags: [CartMaster]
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
 *             $ref: '#/components/schemas/CartMaster'
 *     responses:
 *       200:
 *         description: Updated
 *       404:
 *         description: Not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, controller.updateCartMaster);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @openapi
 * /cartmaster/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a CartMaster entry
 *     tags: [CartMaster]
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
router.delete(secure("/:id"), fusionAuth, controller.deleteCartMaster);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
