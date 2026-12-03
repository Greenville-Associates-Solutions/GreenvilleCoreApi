const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const SongsController = require("../controllers/SongsController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/songs";

/**
 * @swagger
 * components:
 *   schemas:
 *     Song:
 *       type: object
 *       properties:
 *         title:
 *           type: string
 *         artist:
 *           type: string
 *         album:
 *           type: string
  *         albumId:
 *           type: string
 *         year:
 *           type: number
 *         genre:
 *           type: string
 *         cover:
 *           type: string
 *         youtube:
 *           type: string
 *         userid:
 *           type: string
 *         instanceid:
 *           type: string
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
 *         title: "Thunderstruck"
 *         artist: "AC/DC"
 *         album: "The Razors Edge"
 *         year: 1990
 *         genre: "Metal"
 *         cover: "thunderstruck.jpg"
 *         youtube: "v2AC41dglnM?si=Wu2TgrTJkJzmuzkd"
 *         userid: "user_12345"
 *         instanceid: "instance_001"
 */

/**
 * @swagger
 * /api/songs/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new song
 *     tags: [Songs]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Song'
 *     responses:
 *       201:
 *         description: Song created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, SongsController.createSong);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/songs/bulk/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create multiple songs at once
 *     tags: [Songs]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: array
 *             items:
 *               $ref: '#/components/schemas/Song'
 *     responses:
 *       201:
 *         description: Songs created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/bulk"), fusionAuth, SongsController.createManySongs);
credentialHint(router, GROUP, "POST", "/bulk");

/**
 * @swagger
 * /api/songs/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all songs
 *     tags: [Songs]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of songs
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, SongsController.getAllSongs);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/songs/user/{userid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get songs by user ID
 *     tags: [Songs]
 *     parameters:
 *       - in: path
 *         name: userid
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Songs for the user
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/user/:userid"), fusionAuth, SongsController.getSongsByUser);
credentialHint(router, GROUP, "GET", "/user/:userid");

/**
 * @swagger
 * /api/songs/instance/{instanceid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get songs by instance ID
 *     tags: [Songs]
 *     parameters:
 *       - in: path
 *         name: instanceid
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Songs for the instance
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/instance/:instanceid"), fusionAuth, SongsController.getSongsByInstance);
credentialHint(router, GROUP, "GET", "/instance/:instanceid");

/**
 * @swagger
 * /api/songs/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a song by ID
 *     tags: [Songs]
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
 *         description: Song data
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, SongsController.getSongById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/songs/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a song
 *     tags: [Songs]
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
 *             $ref: '#/components/schemas/SSong'
 *     responses:
 *       200:
 *         description: Updated song
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, SongsController.updateSong);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /api/songs/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a song
 *     tags: [Songs]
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
 *         description: Song deleted
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, SongsController.deleteSong);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
