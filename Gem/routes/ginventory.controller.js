// Gem/routes/ginventory.controller.js — port of GinventoryEndpoints's MapGinventoryEndpoints, "/api/Ginventory".
const express = require("express");
const router = express.Router();
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/ginventory.controller");

const GROUP = "/api/Ginventory";

/**
 * @swagger
 * components:
 *   schemas:
 *     Ginventory:
 *       type: object
 *       properties:
 *         id: { type: integer }
 *         auditorId: { type: integer, nullable: true }
 *         inventoryid: { type: string, nullable: true }
 *         inventorytype: { type: integer, nullable: true }
 *         description: { type: string, nullable: true }
 *         serialnumber: { type: string, nullable: true }
 *         region: { type: string, nullable: true }
 *         insertdate: { type: string, nullable: true }
 *         instanceid: { type: integer, nullable: true }
 *         custid: { type: integer, nullable: true }
 *         siteid: { type: integer, nullable: true }
 *         qtyonhand: { type: integer, nullable: true }
 *         qtyonorder: { type: integer, nullable: true }
 *         qtybackordered: { type: integer, nullable: true }
 *         oracleinvid: { type: string, nullable: true }
 *         dynamicsinvid: { type: string, nullable: true }
 *         ncrinvid: { type: string, nullable: true }
 *         mgdContractid: { type: string, nullable: true }
 *         mgdVendor: { type: string, nullable: true }
 *         mgdActivestatus: { type: string, nullable: true }
 *         mgdBillingclass: { type: string, nullable: true }
 *         mgdStartdate: { type: string, nullable: true }
 *         mgdEnddate: { type: string, nullable: true }
 *         mgdWarningdate: { type: string, nullable: true }
 *         mgdNotifyEmail: { type: string, nullable: true }
 *         mgdNotifySms: { type: string, nullable: true }
 * /api/Ginventory/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all Ginventory records (port of GinventoryEndpoints GET /)
 *     tags: [Ginventory]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create a Ginventory record (port of GinventoryEndpoints POST /)
 *     tags: [Ginventory]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/Ginventory' } } } }
 *     responses: { 201: { description: Created }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/Ginventory/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a Ginventory record by id (port of GinventoryEndpoints GET /{id})
 *     tags: [Ginventory]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update a Ginventory record (port of GinventoryEndpoints PUT /{id})
 *     tags: [Ginventory]
 *     parameters: [{ in: path, name: id, required: true, schema: { type: integer } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 202: { description: Accepted }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete a Ginventory record (port of GinventoryEndpoints DELETE /{id})
 *     tags: [Ginventory]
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
 * /api/Ginventory:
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
 * /api/Ginventory/{id}:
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
