const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const productController = require("../controllers/productController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/products";

/**
 * @openapi
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       required:
 *         - SKEWID
 *         - qtyonhand
 *         - listprice
 *       properties:
 *         id:
 *           type: string
 *           description: Auto-generated MongoDB ObjectId
 *         SKEWID:
 *           type: string
 *           description: Unique product identifier
 *         qtyonhand:
 *           type: number
 *         listprice:
 *           type: number
 *         vpdiscount:
 *           type: number
 *         dirdiscount:
 *           type: number
 *         managerdiscount:
 *           type: number
 *         description:
 *           type: string
 *         isUpgrade:
 *           type: boolean
 *           description: Indicates if this product is an upgrade
 *         upgradefromProductId:
 *           type: string
 *           nullable: true
 *           description: Product ID this upgrade applies to
 *         latitude:
 *           type: number
 *         longitude:
 *           type: number
 *         trailmapurl:
 *           type: string
 *         parklogourl:
 *           type: string
 *         pic1url:
 *           type: string
 *         pic2url:
 *           type: string
 *         pic3url:
 *           type: string
 *         pic4url:
 *           type: string
 *         pic5url:
 *           type: string
 *         pic6url:
 *           type: string
 *         pic7url:
 *           type: string
 *         pic8url:
 *           type: string
 *         pic9url:
 *           type: string
 *         vendorid:
 *           type: string
 *         vendorname:
 *           type: string
 *         warehouseid:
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
 *       example:
 *         SKEWID: "ABC123"
 *         qtyonhand: 50
 *         listprice: 199.99
 *         vpdiscount: 10
 *         dirdiscount: 5
 *         managerdiscount: 15
 *         description: "High-quality widget"
 *         isUpgrade: true
 *         upgradefromProductId: "67a1234bcf90123456789abc"
 *         latitude: 34.12345
 *         longitude: -81.23456
 *         trailmapurl: "https://example.com/trailmap.jpg"
 *         parklogourl: "https://example.com/logo.jpg"
 *         pic1url: "https://example.com/pic1.jpg"
 *         vendorid: "VEND001"
 *         vendorname: "WidgetCo"
 *         warehouseid: "001"
 */

/**
 * @openapi
 * /products/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all products
 *     tags:
 *       - Products
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of products
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, productController.getAllProducts);
credentialHint(router, GROUP, "GET", "/");

/**
 * @openapi
 * /products/upgrades/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all upgrade products
 *     tags:
 *       - Products
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of upgrade products
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 *       404:
 *         description: No upgrade products found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/upgrades"), fusionAuth, productController.getUpgradeProducts);
credentialHint(router, GROUP, "GET", "/upgrades");

/**
 * @openapi
 * /products/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a product by ID
 *     tags:
 *       - Products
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
 *         description: Product found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: Product not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, productController.getProductById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @openapi
 * /products/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new product
 *     tags:
 *       - Products
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Product'
 *     responses:
 *       201:
 *         description: Product created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, productController.createProduct);
credentialHint(router, GROUP, "POST", "/");

/**
 * @openapi
 * /products/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a product
 *     tags:
 *       - Products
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
 *             $ref: '#/components/schemas/Product'
 *     responses:
 *       200:
 *         description: Product updated
 *       404:
 *         description: Product not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, productController.updateProduct);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @openapi
 * /products/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a product
 *     tags:
 *       - Products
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
 *         description: Product deleted
 *       404:
 *         description: Product not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, productController.deleteProduct);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
