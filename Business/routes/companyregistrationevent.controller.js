// Business/routes/companyregistrationevent.controller.js — port of CompanyRegistrationEventController's MapCompanyRegistrationEventEndpoints, "/api/companyregistrationevent".
const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../../middleware/validateParams");
const { fusionAuth, secure, credentialHint } = require("../../middleware/fusionAuth");
const controller = require("../controllers/companyregistrationevent.controller");

router.param("id", objectIdParam);
const GROUP = "/api/companyregistrationevent";

/**
 * @swagger
 * components:
 *   schemas:
 *     CompanyRegistrationEvent:
 *       type: object
 *       properties:
 *         _id: { type: string }
 *         companyRegistrationId: { type: string }
 *         eventDate: { type: string, format: date-time }
 *         eventName: { type: string, description: "e.g. 'Founding', 'Series A amendment'" }
 *         totalSharesAuthorized: { type: integer, description: "The new total as of this event, not a delta" }
 *         notes: { type: string }
 * /api/companyregistrationevent/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all registration events (port of ICompanyRegistrationEventService.GetAll)
 *     tags: [CompanyRegistrationEvent]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   post:
 *     summary: Create an event, recomputes the parent registration's totalSharesAuthorized (port of ICompanyRegistrationEventService.Create)
 *     tags: [CompanyRegistrationEvent]
 *     parameters: [$ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     requestBody: { required: true, content: { application/json: { schema: { $ref: '#/components/schemas/CompanyRegistrationEvent' } } } }
 *     responses: { 200: { description: OK }, 400: { description: Bad request }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/companyregistrationevent/by-registration/{companyRegistrationId}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Every event for one registration, newest first (port of ICompanyRegistrationEventService.GetByRegistration)
 *     tags: [CompanyRegistrationEvent]
 *     parameters: [{ in: path, name: companyRegistrationId, required: true, schema: { type: string } }, $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 * /api/companyregistrationevent/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a registration event by id (port of ICompanyRegistrationEventService.GetById)
 *     tags: [CompanyRegistrationEvent]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   put:
 *     summary: Update an event, recomputes the parent registration's totalSharesAuthorized (port of ICompanyRegistrationEventService.Update)
 *     tags: [CompanyRegistrationEvent]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 *   delete:
 *     summary: Delete an event, recomputes the parent registration's totalSharesAuthorized (port of ICompanyRegistrationEventService.Delete)
 *     tags: [CompanyRegistrationEvent]
 *     parameters: [$ref: '#/components/parameters/MongoId', $ref: '#/components/parameters/FusionUsername', $ref: '#/components/parameters/FusionPassword', $ref: '#/components/parameters/FusionToken']
 *     responses: { 200: { description: OK }, 404: { description: Not found }, 401: { $ref: '#/components/responses/FusionUnauthorized' } }
 */
router.get(secure("/"), fusionAuth, controller.getAll);
credentialHint(router, GROUP, "GET", "/");
router.post(secure("/"), fusionAuth, controller.create);
credentialHint(router, GROUP, "POST", "/");
router.get(secure("/by-registration/:companyRegistrationId"), fusionAuth, controller.getByRegistration);
credentialHint(router, GROUP, "GET", "/by-registration/:companyRegistrationId");
router.get(secure("/:id"), fusionAuth, controller.getById);
credentialHint(router, GROUP, "GET", "/:id");
router.put(secure("/:id"), fusionAuth, controller.update);
credentialHint(router, GROUP, "PUT", "/:id");
router.delete(secure("/:id"), fusionAuth, controller.remove);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;

/**
 * @swagger
 * /api/companyregistrationevent:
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
 * /api/companyregistrationevent/by-registration/{companyRegistrationId}:
 *   get:
 *     summary: "GET credential-hint route returns FusionIdentity HTTP 401"
 *     description: The credential-less route returns FusionIdentity error 1002 with a secured-route example.
 *     parameters:
 *       - in: path
 *         name: companyRegistrationId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 * /api/companyregistrationevent/{id}:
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
