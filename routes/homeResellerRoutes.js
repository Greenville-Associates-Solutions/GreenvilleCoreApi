const express = require('express');
const router = express.Router();
const { numberParam, objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
router.param("addressId", numberParam);
const controller = require('../controllers/homeResellerController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/homes";

/**
 * @swagger
 * tags:
 *   name: HomeReseller
 *   description: API for managing home reseller properties
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Address:
 *       type: object
 *       properties:
 *         Id:
 *           type: number
 *         street:
 *           type: string
 *         address2:
 *           type: string
 *         unit:
 *           type: string
 *         city:
 *           type: string
 *         state:
 *           type: string
 *         zipCode:
 *           type: string
 *         coordinates:
 *           type: object
 *           properties:
 *             lat:
 *               type: number
 *             lng:
 *               type: number
 *
 *     FloorPlan:
 *       type: object
 *       properties:
 *         bedrooms:
 *           type: number
 *         bathrooms:
 *           type: number
 *         squareFeet:
 *           type: number
 *         layoutDescription:
 *           type: string
 *         images:
 *           type: array
 *           items:
 *             type: string
 *
 *     HomeReseller:
 *       type: object
 *       required:
 *         - userid
 *         - resellerName
 *         - contactEmail
 *         - address
 *         - floorPlan
 *         - price
 *       properties:
 *         userid:
 *           type: string
 *         username:
 *           type: string
 *         resellerName:
 *           type: string
 *         contactEmail:
 *           type: string
 *         contactPhone:
 *           type: string
 *         address:
 *           $ref: '#/components/schemas/Address'
 *         floorPlan:
 *           $ref: '#/components/schemas/FloorPlan'
 *         yearBuilt:
 *           type: number
 *         yearLastSold:
 *           type: number
 *         lotSizeSqFt:
 *           type: number
 *         propertyType:
 *           type: string
 *           enum: [single-family, townhome, condo, multi-family]
 *         appraisedvalue:
 *           type: number
 *         appraiser:
 *           type: string
 *         price:
 *           type: number
 *         status:
 *           type: string
 *           enum: [available, pending, sold]
 *         description:
 *           type: string
 *         images:
 *           type: array
 *           items:
 *             type: string
 *         createdAt:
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
 * /api/homes/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new home reseller property
 *     tags: [HomeReseller]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/'), fusionAuth, controller.createProperty);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/homes/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get properties with optional filters
 *     tags: [HomeReseller]
 *     parameters:
 *       - in: query
 *         name: propertyid
 *         schema:
 *           type: string
 *       - in: query
 *         name: userid
 *         schema:
 *           type: string
 *       - in: query
 *         name: username
 *         schema:
 *           type: string
 *       - in: query
 *         name: resellerName
 *         schema:
 *           type: string
 *       - in: query
 *         name: addressId
 *         schema:
 *           type: number
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of properties
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/'), fusionAuth, controller.getProperties);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/homes/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a single property by MongoDB ID
 *     tags: [HomeReseller]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/:id'), fusionAuth, controller.getPropertyById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/homes/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a property by MongoDB ID
 *     tags: [HomeReseller]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure('/:id'), fusionAuth, controller.updateProperty);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /api/homes/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a property by MongoDB ID
 *     tags: [HomeReseller]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/:id'), fusionAuth, controller.deleteProperty);
credentialHint(router, GROUP, "DELETE", "/:id");

/* ------------------------------------------------------------------
   ⭐ CUSTOM ADDRESS.Id ROUTES
-------------------------------------------------------------------*/

/**
 * @swagger
 * /api/homes/address/{addressId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a property by Address.Id
 *     tags: [HomeReseller]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/address/:addressId'), fusionAuth, controller.getPropertyByAddressId);
credentialHint(router, GROUP, "GET", "/address/:addressId");

/**
 * @swagger
 * /api/homes/address/{addressId}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a property by Address.Id
 *     tags: [HomeReseller]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure('/address/:addressId'), fusionAuth, controller.updatePropertyByAddressId);
credentialHint(router, GROUP, "PUT", "/address/:addressId");

/**
 * @swagger
 * /api/homes/address/{addressId}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a property by Address.Id
 *     tags: [HomeReseller]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/address/:addressId'), fusionAuth, controller.deletePropertyByAddressId);
credentialHint(router, GROUP, "DELETE", "/address/:addressId");

module.exports = router;
