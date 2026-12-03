// routes/albumRoutes.js
const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const {
  createAlbum,
  getAllAlbums,
  getAlbumById,
  updateAlbum,
  deleteAlbum
} = require("../controllers/albumController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/albums";

/**
 * @swagger
 * tags:
 *   name: Albums
 *   description: Album management
 */

/**
 * @swagger
 * /api/albums/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new album
 *     tags: [Albums]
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
 *             properties:
 *               title: { type: string, example: "Thriller" }
 *               artist: { type: string, example: "Michael Jackson" }
 *               year: { type: number, example: 1982 }
 *               genre: { type: string, example: "Pop" }
 *               cover: { type: string, example: "https://image.url" }
 *               youtube: { type: string, example: "https://youtube.com/..." }
 *               userid: { type: string, example: "user-123" }
 *               instanceid: { type: string, example: "instance-456" }
 *     responses:
 *       201: { description: Album created }
 *       500: { description: Server error }
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, createAlbum);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /api/albums/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all albums
 *     tags: [Albums]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200: { description: List of albums }
 *       500: { description: Server error }
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, getAllAlbums);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/albums/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get an album by ID
 *     tags: [Albums]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200: { description: Album found }
 *       404: { description: Album not found }
 *       500: { description: Server error }
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, getAlbumById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /api/albums/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update an album
 *     tags: [Albums]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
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
 *       200: { description: Album updated }
 *       404: { description: Album not found }
 *       500: { description: Server error }
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, updateAlbum);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /api/albums/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete an album
 *     tags: [Albums]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200: { description: Album deleted }
 *       404: { description: Album not found }
 *       500: { description: Server error }
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, deleteAlbum);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
