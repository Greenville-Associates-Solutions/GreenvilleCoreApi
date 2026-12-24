// Business/routes/userwatchlist.controller.js — port of UserWatchlistEndpoints's MapUserWatchlistEndpoints, "/api/UserWatchlist".
const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../../middleware/validateParams");
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/userwatchlist.controller");

router.param("id", objectIdParam);
const GROUP = "/api/UserWatchlist";

/**
 * @swagger
 * components:
 *   schemas:
 *     UserWatchlist:
 *       type: object
 *       properties:
 *         _id: { type: string }
 *         userId: { type: string }
 *         ticker: { type: string }
 *         companyName: { type: string, nullable: true }
 *         exchange: { type: string, nullable: true }
 *         createdAt: { type: string, format: date-time }
 * /api/UserWatchlist/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all watchlist rows, ordered by id (port of UserWatchlistEndpoints GET /)
 *     tags: [UserWatchlist]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Add a ticker to a user's watchlist; 409 if it's already there (port of UserWatchlistEndpoints POST /)
 *     tags: [UserWatchlist]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/UserWatchlist' } } } }
 *     responses: { 200: { description: OK }, 400: { description: Bad request }, 409: { description: Already on watchlist }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/UserWatchlist/bulk/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Replace a user's entire watchlist with the given ticker list (port of UserWatchlistEndpoints POST /bulk)
 *     tags: [UserWatchlist]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { type: object, properties: { userId: { type: string }, tickers: { type: array, items: { type: string } } } } } } }
 *     responses: { 200: { description: OK }, 400: { description: Bad request }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/UserWatchlist/user/{userId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a user's watchlist, ordered by ticker (port of UserWatchlistEndpoints GET /user/{userId})
 *     tags: [UserWatchlist]
 *     parameters: [{ in: path, name: userId, required: true, schema: { type: string } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/UserWatchlist/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get watchlist rows matching an id (port of UserWatchlistEndpoints GET /{id})
 *     tags: [UserWatchlist]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update a watchlist row's ticker/companyName/exchange; 409 if the new ticker is a duplicate (port of UserWatchlistEndpoints PUT /{id})
 *     tags: [UserWatchlist]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 400: { description: Bad request }, 404: { description: Not found }, 409: { description: Duplicate ticker }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a watchlist row (port of UserWatchlistEndpoints DELETE /{id})
 *     tags: [UserWatchlist]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 */
router.get(secure("/"), fusionAuth, controller.getAll);
credentialHint(router, GROUP, "GET", "/");
router.post(secure("/"), fusionAuth, controller.create);
credentialHint(router, GROUP, "POST", "/");
router.post(secure("/bulk"), fusionAuth, controller.replaceBulk);
credentialHint(router, GROUP, "POST", "/bulk");
router.get(secure("/user/:userId"), fusionAuth, controller.getByUser);
credentialHint(router, GROUP, "GET", "/user/:userId");
router.get(secure("/:id"), fusionAuth, controller.getById);
credentialHint(router, GROUP, "GET", "/:id");
router.put(secure("/:id"), fusionAuth, controller.update);
credentialHint(router, GROUP, "PUT", "/:id");
router.delete(secure("/:id"), fusionAuth, controller.remove);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;

/**
 * @swagger
 * /api/UserWatchlist:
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
 * /api/UserWatchlist/bulk:
 *   post:
 *     summary: "POST credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/UserWatchlist/user/{userId}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/UserWatchlist/{id}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - $ref: '#/components/parameters/MongoId'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *   put:
 *     summary: "PUT credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - $ref: '#/components/parameters/MongoId'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *   delete:
 *     summary: "DELETE credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - $ref: '#/components/parameters/MongoId'
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
