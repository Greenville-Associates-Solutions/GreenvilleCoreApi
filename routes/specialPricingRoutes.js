const express = require('express');
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const SpecialPricingController = require('../controllers/SpecialPricingController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/specialpricing";

/**
 * @swagger
 * tags:
 *   name: SpecialPricing
 *   description: Special pricing request endpoints
 */

/**
 * @swagger
 * /api/specialpricing/user/{userId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get special pricing requests by userId
 *     tags: [SpecialPricing]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/user/:userId'), fusionAuth, SpecialPricingController.getByUser);
credentialHint(router, GROUP, "GET", "/user/:userId");

/**
 * @swagger
 * /api/specialpricing/region/{region}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get special pricing requests by region
 *     tags: [SpecialPricing]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/region/:region'), fusionAuth, SpecialPricingController.getByRegion);
credentialHint(router, GROUP, "GET", "/region/:region");

/**
 * @swagger
 * /api/specialpricing/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get special pricing request by ID
 *     tags: [SpecialPricing]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/:id'), fusionAuth, SpecialPricingController.getOne);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/specialpricing/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all special pricing requests
 *     tags: [SpecialPricing]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/'), fusionAuth, SpecialPricingController.getAll);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/specialpricing/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new special pricing request
 *     tags: [SpecialPricing]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/'), fusionAuth, SpecialPricingController.create);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/specialpricing/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a special pricing request
 *     tags: [SpecialPricing]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure('/:id'), fusionAuth, SpecialPricingController.update);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /api/specialpricing/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a special pricing request
 *     tags: [SpecialPricing]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/:id'), fusionAuth, SpecialPricingController.remove);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
