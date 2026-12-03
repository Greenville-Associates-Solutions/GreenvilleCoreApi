const express = require('express');
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const controller = require('../controllers/twitterRequestController');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/twitterrequests";

/**
 * @openapi
 * /api/twitterrequests/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new Twitter deletion request
 *     tags:
 *       - Twitter Requests
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userid
 *               - twittername
 *               - requesttype
 *             properties:
 *               userid:
 *                 type: string
 *                 example: "1"
 *               twittername:
 *                 type: string
 *                 example: "stritzk"
 *               twitterpassword:
 *                 type: string
 *                 example: "mypassword"
 *               requesttype:
 *                 type: integer
 *                 enum: [1, 2, 3, 4, 5, 6]
 *                 example: 1
 *               oathstring:
 *                 type: string
 *                 example: "string"
 *     responses:
 *       201:
 *         description: Created
 *       400:
 *         description: Bad Request
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure('/'), fusionAuth, controller.createTwitterRequest);
credentialHint(router, GROUP, "POST", "/");

/**
 * @openapi
 * /api/twitterrequests/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all Twitter deletion requests
 *     tags:
 *       - Twitter Requests
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of requests
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/'), fusionAuth, controller.getAllTwitterRequests);
credentialHint(router, GROUP, "GET", "/");

/**
 * @openapi
 * /api/twitterrequests/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a single Twitter deletion request by ID
 *     tags:
 *       - Twitter Requests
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
 *         description: Found
 *       404:
 *         description: Not Found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure('/:id'), fusionAuth, controller.getTwitterRequestById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @openapi
 * /api/twitterrequests/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a Twitter deletion request
 *     tags:
 *       - Twitter Requests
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
 *             type: object
 *     responses:
 *       200:
 *         description: Updated
 *       404:
 *         description: Not Found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure('/:id'), fusionAuth, controller.updateTwitterRequest);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @openapi
 * /api/twitterrequests/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a Twitter deletion request
 *     tags:
 *       - Twitter Requests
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
 *         description: Deleted
 *       404:
 *         description: Not Found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure('/:id'), fusionAuth, controller.deleteTwitterRequest);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
