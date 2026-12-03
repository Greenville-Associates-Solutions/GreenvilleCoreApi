const router = require('express').Router();
const { numberParam } = require("../middleware/validateParams");
router.param("id", numberParam);
const LicenseType = require('../models/LicenseType');
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/api/licensetypes";

/**
 * @swagger
 * tags:
 *   name: LicenseTypes
 *   description: Manage license types
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     LicenseType:
 *       type: object
 *       required:
 *         - LicenseTypeName
 *         - Description
 *       properties:
 *         LicenseTypeID:
 *           type: integer
 *           description: Auto-incremented ID
 *         LicenseTypeName:
 *           type: string
 *           description: Name of the license type
 *         Description:
 *           type: string
 *           description: Description of the license type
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
 *         LicenseTypeID: 1
 *         LicenseTypeName: "Enterprise"
 *         Description: "Full enterprise-level licensing"
 */

/**
 * @swagger
 * /api/licensetypes/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all license types
 *     tags: [LicenseTypes]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of license types
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *   post:
 *     summary: Create a new license type
 *     tags: [LicenseTypes]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LicenseType'
 *     responses:
 *       201:
 *         description: License type created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */

// CREATE
router.post(secure('/'), fusionAuth, async (req, res) => {
  try {
    const licenseType = new LicenseType(req.body);
    const saved = await licenseType.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
credentialHint(router, GROUP, "POST", "/");

// READ ALL
router.get(secure('/'), fusionAuth, async (req, res) => {
  try {
    const types = await LicenseType.find();
    res.json(types);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /api/licensetypes/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a license type by ID
 *     tags: [LicenseTypes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: License type found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *   put:
 *     summary: Update a license type
 *     tags: [LicenseTypes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LicenseType'
 *     responses:
 *       200:
 *         description: License type updated
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 *   delete:
 *     summary: Delete a license type
 *     tags: [LicenseTypes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: License type deleted
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */

// READ ONE
router.get(secure('/:id'), fusionAuth, async (req, res) => {
  try {
    const type = await LicenseType.findOne({ LicenseTypeID: req.params.id });
    if (!type) return res.status(404).json({ error: 'License type not found' });
    res.json(type);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
credentialHint(router, GROUP, "GET", "/:id");

// UPDATE
router.put(secure('/:id'), fusionAuth, async (req, res) => {
  try {
    const updated = await LicenseType.findOneAndUpdate(
      { LicenseTypeID: req.params.id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ error: 'License type not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
credentialHint(router, GROUP, "PUT", "/:id");

// DELETE
router.delete(secure('/:id'), fusionAuth, async (req, res) => {
  try {
    const deleted = await LicenseType.findOneAndDelete({
      LicenseTypeID: req.params.id
    });
    if (!deleted) return res.status(404).json({ error: 'License type not found' });
    res.json({ message: 'License type deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
