const express = require("express");
const router = express.Router();
const { numberParam, objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
router.param("userid", numberParam);
const cardController = require("../controllers/cardController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): see routes/userRoutes.js for the reference implementation.
const GROUP = "/cards";

/**
 * @swagger
 * components:
 *   schemas:
 *     Card:
 *       type: object
 *       required:
 *         - cardId
 *         - uid
 *         - mongoid
 *         - cardType
 *         - cardVendor
 *         - cardLast4
 *         - cardExpDate
 *         - billingZip
 *         - fullname
 *         - fullcardnumber
 *         - userid
 *       properties:
 *         cardId:
 *           type: number
 *         uid:
 *           type: string
 *         mongoid:
 *           type: string
 *         cardType:
 *           type: string
 *         cardVendor:
 *           type: string
 *         cardLast4:
 *           type: string
 *         cardExpDate:
 *           type: string
 *         billingZip:
 *           type: string
 *         isActive:
 *           type: number
 *         cardbtn:
 *           type: string
 *         fullname:
 *           type: string
 *         fullcardnumber:
 *           type: string
 *         userid:
 *           type: number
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
 * /cards/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Cards]
 *     summary: Get all saved cards
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of cards
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, cardController.getCards);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /cards/{apiusername}/{apipassword}/{token}:
 *   post:
 *     tags: [Cards]
 *     summary: Add a new saved card
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/Card"
 *     responses:
 *       201:
 *         description: Card created
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, cardController.createCard);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /cards/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Cards]
 *     summary: Get a card by Mongo _id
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
 *         description: Card found
 *       404:
 *         description: Card not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, cardController.getCardById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /cards/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     tags: [Cards]
 *     summary: Update a saved card by Mongo _id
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
 *             $ref: "#/components/schemas/Card"
 *     responses:
 *       200:
 *         description: Card updated
 *       404:
 *         description: Card not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, cardController.updateCard);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /cards/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     tags: [Cards]
 *     summary: Delete a saved card by Mongo _id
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
 *         description: Card deleted
 *       404:
 *         description: Card not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, cardController.deleteCard);
credentialHint(router, GROUP, "DELETE", "/:id");

/* ---------------------------------------------------------
   NEW CRUD ROUTES BY mongoid
--------------------------------------------------------- */

/**
 * @swagger
 * /cards/mongoid/{mongoid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Cards]
 *     summary: Get a card by mongoid
 *     parameters:
 *       - in: path
 *         name: mongoid
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Card found
 *       404:
 *         description: Card not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/mongoid/:mongoid"), fusionAuth, cardController.getCardsByMongoId);
credentialHint(router, GROUP, "GET", "/mongoid/:mongoid");


/**
 * @swagger
 * /cards/mongoid/{mongoid}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     tags: [Cards]
 *     summary: Update a card by mongoid
 *     parameters:
 *       - in: path
 *         name: mongoid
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
 *             $ref: "#/components/schemas/Card"
 *     responses:
 *       200:
 *         description: Card updated
 *       404:
 *         description: Card not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/mongoid/:mongoid"), fusionAuth, cardController.updateCardByMongoId);
credentialHint(router, GROUP, "PUT", "/mongoid/:mongoid");

/**
 * @swagger
 * /cards/mongoid/{mongoid}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     tags: [Cards]
 *     summary: Delete a card by mongoid
 *     parameters:
 *       - in: path
 *         name: mongoid
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Card deleted
 *       404:
 *         description: Card not found
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/mongoid/:mongoid"), fusionAuth, cardController.deleteCardByMongoId);
credentialHint(router, GROUP, "DELETE", "/mongoid/:mongoid");

/* ---------------------------------------------------------
   USER FILTER ROUTES
--------------------------------------------------------- */

/**
 * @swagger
 * /cards/user/{userid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Cards]
 *     summary: Get all cards for a specific user (by userid)
 *     parameters:
 *       - in: path
 *         name: userid
 *         required: true
 *         schema:
 *           type: number
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Cards for the user
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/user/:userid"), fusionAuth, cardController.getCardsByUser);
credentialHint(router, GROUP, "GET", "/user/:userid");

/**
 * @swagger
 * /cards/user/uid/{uid}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     tags: [Cards]
 *     summary: Get all cards for a specific user (by uid)
 *     parameters:
 *       - in: path
 *         name: uid
 *         required: true
 *         schema:
 *           type: string
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: Cards for the user by uid
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/user/uid/:uid"), fusionAuth, cardController.getCardsByUid);
credentialHint(router, GROUP, "GET", "/user/uid/:uid");

module.exports = router;
