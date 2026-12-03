const express = require("express");
const {
  getManagers,
  getManagerById,
  createManager,
  updateManager,
  deleteManager
} = require("../controllers/managerController.js");

const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/managers";

/**
 * @swagger
 * tags:
 *   name: Managers
 *   description: Manager hierarchy and assignment API
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Manager:
 *       type: object
 *       properties:
 *         manager:
 *           type: string
 *         company:
 *           type: string
 *         users:
 *           type: array
 *           items:
 *             type: string
 *         supervisorid:
 *           type: string
 *         isceo:
 *           type: number
 *           enum: [0, 1]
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
 *         manager: "65f1c2a9b1234a0012cd5678"
 *         company: "65f1c2a9b1234a0012cd9999"
 *         users: ["65f1c2a9b1234a0012cd7777", "65f1c2a9b1234a0012cd8888"]
 *         supervisorid: "65f1c2a9b1234a0012cd1111"
 *         isceo: 0
 */

/**
 * @swagger
 * /managers/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all managers
 *     tags: [Managers]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of managers
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, getManagers);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /managers/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get manager by ID
 *     tags: [Managers]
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
 *         description: Manager data
 *       404:
 *         description: Manager not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, getManagerById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /managers/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new manager
 *     tags: [Managers]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Manager'
 *     responses:
 *       201:
 *         description: Manager created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, createManager);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /managers/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a manager
 *     tags: [Managers]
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
 *             $ref: '#/components/schemas/Manager'
 *     responses:
 *       200:
 *         description: Manager updated
 *       404:
 *         description: Manager not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, updateManager);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /managers/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a manager
 *     tags: [Managers]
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
 *         description: Manager deleted
 *       404:
 *         description: Manager not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, deleteManager);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
