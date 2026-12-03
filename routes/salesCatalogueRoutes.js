const express = require("express");
const router = express.Router();
const { objectIdParam, numberParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
router.param("parkId", numberParam);
const salesCatalogueController = require("../controllers/salesCatalogueController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/salescatalogue";

/**
 * @swagger
 * components:
 *   schemas:
 *     SalesCatalogue:
 *       type: object
 *       required:
 *         - salesCatalogueId
 *         - parkId
 *         - serviceType
 *         - serviceName
 *         - price
 *       properties:
 *         salesCatalogueId:
 *           type: number
 *         parkId:
 *           type: number
 *         serviceType:
 *           type: string
 *         serviceName:
 *           type: string
 *         description:
 *           type: string
 *         price:
 *           type: number
 *         isActive:
 *           type: number
 *         state:
 *           type: number
 *         global:
 *           type: number
 *         qtyadults:
 *           type: number
 *         qtychildren:
 *           type: number
 *         national:
 *           type: number
 *         startDate:
 *           type: string
 *           format: date-time
 *         endDate:
 *           type: string
 *           format: date-time
 *         productclass:
 *           type: string
 *         siteid:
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
 * /salescatalogue/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Sales Catalogue]
 *     summary: Get all sales catalogue items
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of catalogue items
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: "#/components/schemas/SalesCatalogue"
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, salesCatalogueController.getItems);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /salescatalogue/{apiusername}/{apipassword}/{token}:
 *   post:
 *     tags: [Sales Catalogue]
 *     summary: Create a new sales catalogue item
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/SalesCatalogue"
 *     responses:
 *       201:
 *         description: Catalogue item created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, salesCatalogueController.createItem);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /salescatalogue/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Sales Catalogue]
 *     summary: Get a catalogue item by ID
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
 *         description: Catalogue item found
 *       404:
 *         description: Catalogue item not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, salesCatalogueController.getItemById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /salescatalogue/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     tags: [Sales Catalogue]
 *     summary: Update a catalogue item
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
 *             $ref: "#/components/schemas/SalesCatalogue"
 *     responses:
 *       200:
 *         description: Catalogue item updated
 *       404:
 *         description: Catalogue item not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, salesCatalogueController.updateItem);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /salescatalogue/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     tags: [Sales Catalogue]
 *     summary: Delete a catalogue item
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
 *         description: Catalogue item deleted
 *       404:
 *         description: Catalogue item not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, salesCatalogueController.deleteItem);
credentialHint(router, GROUP, "DELETE", "/:id");

/**
 * @swagger
 * /salescatalogue/park/{parkId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Sales Catalogue]
 *     summary: Get catalogue items by park ID
 *     parameters:
 *       - in: path
 *         name: parkId
 *         required: true
 *         schema:
 *           type: number
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Catalogue items for the park
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/park/:parkId"), fusionAuth, salesCatalogueController.getItemsByPark);
credentialHint(router, GROUP, "GET", "/park/:parkId");

module.exports = router;
