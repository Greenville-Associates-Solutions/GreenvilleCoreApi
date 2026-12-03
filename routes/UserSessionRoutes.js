const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const UserSession = require("../models/UserSession");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/usersessions";

/**
 * @swagger
 * components:
 *   schemas:
 *     UserSession:
 *       type: object
 *       properties:
 *         id:
 *           type: number
 *         userid:
 *           type: number
 *         token:
 *           type: string
 *         acknowledged:
 *           type: number
 *         actionpriority:
 *           type: number
 *         sessionstart:
 *           type: string
 *         sessionend:
 *           type: string
 *         sessionrecorded:
 *           type: number
 *         sessionrecordurl:
 *           type: string
 *         sessiondescription:
 *           type: string
 *         sessionusername:
 *           type: string
 *         sessionemail:
 *           type: string
 *         sessionfirstname:
 *           type: string
 *         sessionlastname:
 *           type: string
 *         sessionfullname:
 *           type: string
 *         sessioncomplete:
 *           type: number
 *         twofactorkey:
 *           type: string
 *         twofactorkeysmsdestination:
 *           type: string
 *         twofactorkeyemaildestination:
 *           type: string
 *         twofactorprovider:
 *           type: string
 *         twofactorprovidertoken:
 *           type: string
 *         twofactorproviderauthstring:
 *           type: string
 *         useridasstring:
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
 * tags:
 *   - name: UserSessions
 *     description: User session tracking and authentication logs
 */

/**
 * @swagger
 * /usersessions/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [UserSessions]
 *     summary: Get all user sessions
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of user sessions
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/UserSession'
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, async (req, res) => {
  try {
    const sessions = await UserSession.find();
    res.json(sessions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /usersessions/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [UserSessions]
 *     summary: Get a user session by ID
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
 *         description: User session found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UserSession'
 *       404:
 *         description: Session not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, async (req, res) => {
  try {
    const session = await UserSession.findById(req.params.id);
    if (!session) return res.status(404).json({ message: "Session not found" });
    res.json(session);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /usersessions/{apiusername}/{apipassword}/{token}:
 *   post:
 *     tags: [UserSessions]
 *     summary: Create a new user session
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UserSession'
 *     responses:
 *       201:
 *         description: User session created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, async (req, res) => {
  try {
    const session = new UserSession(req.body);
    await session.save();
    res.status(201).json(session);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /usersessions/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     tags: [UserSessions]
 *     summary: Update a user session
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
 *             $ref: '#/components/schemas/UserSession'
 *     responses:
 *       200:
 *         description: User session updated
 *       404:
 *         description: Session not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, async (req, res) => {
  try {
    const session = await UserSession.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!session) return res.status(404).json({ message: "Session not found" });
    res.json(session);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /usersessions/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     tags: [UserSessions]
 *     summary: Delete a user session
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
 *         description: User session deleted
 *       404:
 *         description: Session not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, async (req, res) => {
  try {
    const session = await UserSession.findByIdAndDelete(req.params.id);
    if (!session) return res.status(404).json({ message: "Session not found" });
    res.json({ message: "Session deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
