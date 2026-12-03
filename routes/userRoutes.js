const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
router.param("id", objectIdParam);
const userController = require("../controllers/userController");
const { fusionAuth, secure, credentialHint } = require("../middleware/fusionAuth");

// FusionAuth (G4 parity): every endpoint below is reached at its route + /:apiusername/:apipassword/:token,
// validated by services/ValidationRoutines.validateRequest (see middleware/fusionAuth.js). The original
// credential-less path stays mounted too, answering FusionIdentity Error 1002 with an example of the secured
// route, matching analyticsgen4rev2/controllers/Users.cs (MapUserEndpoints: every route has a "NO CREDENTIALS"
// hint route + a "SECURE" route behind FusionAuth).
const GROUP = "/users";

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User management and CRUD operations
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       properties:
 *         id: { type: number }
 *         userid: { type: number }
 *         useridstring: { type: string }
 *         uidstring: { type: string }
 *         firstname: { type: string }
 *         lastname: { type: string }
 *         fullname: { type: string }
 *         displayname: { type: string }
 *         username: { type: string }
 *         pronoun: { type: string }
 *         tenantid: { type: string }
 *         email:
 *           type: string
 *           format: email
 *         phone: { type: string }
 *         cellphone: { type: string }
 *         sms: { type: number }
 *         fax: { type: string }
 *         btnphone: { type: string }
 *         dateOfBirth: { type: string }
 *         maritalstatus: { type: string }
 *         address1: { type: string }
 *         address2: { type: string }
 *         city: { type: string }
 *         state: { type: string }
 *         postalzip: { type: string }
 *         country: { type: string }
 *         password: { type: string }
 *         plainpassword: { type: string }
 *         hashedpassword: { type: string }
 *         passwordtype: { type: number }
 *         resettoken: { type: string }
 *         resettokenexpiration:
 *           type: string
 *           format: date-time
 *         usertwofactorenabled: { type: boolean }
 *         usertwofactortype: { type: string }
 *         usertwofactorkeysmsdestination: { type: string }
 *         twofactorkeyemaildestination: { type: string }
 *         twofactorprovider: { type: string }
 *         twofactorprovidertoken: { type: string }
 *         twofactorproviderauthstring: { type: string }
 *         employee: { type: boolean }
 *         employeeid: { type: string }
 *         buid: { type: number }
 *         managerid: { type: number }
 *         regionid: { type: number }
 *         microsoftid: { type: string }
 *         ncrid: { type: string }
 *         oracleid: { type: string }
 *         azureid: { type: string }
 *         companyId: { type: string }
 *         companyid: { type: string }
 *         branchId: { type: string }
 *         branchid: { type: number }
 *         role:
 *           type: string
 *           enum: ["admin", "manager", "guest", "superuser", "registered", "systemadmin"]
 *           default: registered
 *         corporateuser: { type: string }
 *         status:
 *           type: string
 *           enum: ["active", "inactive", "pending"]
 *         university: { type: string }
 *         university1: { type: string }
 *         university2: { type: string }
 *         linkedinurl: { type: string }
 *         instagramurl: { type: string }
 *         vimeourl: { type: string }
 *         facebookurl: { type: string }
 *         googleurl: { type: string }
 *         publicprojectid: { type: string }
 *         jid: { type: number }
 *         btn: { type: string }
 *         iscertified: { type: boolean }
 *         activepictureurl: { type: string }
 *         defaultinstanceid: { type: string }
 *         defaultshardid: { type: string }
 *         cartMasterIndex: { type: number }
 *         userProfileIndex: { type: number }
 *         apiusername: { type: string }
 *         apipassword:
 *           type: string
 *           format: password
 *           writeOnly: true
 *         token: { type: string }
 *         twoFactorRequired: { type: integer, default: 0 }
 *         analystId: { type: integer }
 *         customerId: { type: string }
 *         role2: { type: string }
 *         role3: { type: string }
 *         investorMode: { type: string }
 *         investorGroupId: { type: string }
 *         groupid1: { type: string }
 *         groupid2: { type: string }
 *         groupid3: { type: string }
 *         groupid4: { type: string }
 *         groupid5: { type: string }
 *         accountstatus: { type: string }
 *         accountactiondate: { type: string }
 *         accountactiondescription: { type: string }
 *         title: { type: string }
 *         title2: { type: string }
 *         addressId: { type: integer }
 *         profileurl: { type: string }
 *         cipherSupportId: { type: string }
 *         targetcipher: { type: string }
 *         applicationIds:
 *           type: array
 *           items: { type: string }
 *         applicationPermissions:
 *           type: array
 *           items: { type: string }
 *         database:
 *           type: array
 *           items: { type: string }
 *         databaseTables:
 *           type: array
 *           items: { type: string }
 *         databaseFields:
 *           type: array
 *           items: { type: string }
 *         isDeleted: { type: integer, default: 0 }
 *         isDisabled: { type: integer, default: 0 }
 *         captcha: { type: string }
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
 *       required:
 *         - fullname
 *         - email
 */

/**
 * @swagger
 * /users/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get all users
 *     tags: [Users]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     responses:
 *       200:
 *         description: List of users
 *       500:
 *         description: Failed to fetch users
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/"), fusionAuth, userController.getUsers);
credentialHint(router, GROUP, "GET", "/");

/**
 * @swagger
 * /users/{apiusername}/{apipassword}/{token}:
 *   post:
 *     summary: Create a new user
 *     tags: [Users]
 *     parameters:
 *       - $ref: '#/components/parameters/FusionUsername'
 *       - $ref: '#/components/parameters/FusionPassword'
 *       - $ref: '#/components/parameters/FusionToken'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       201:
 *         description: User created
 *       409:
 *         description: Email already exists
 *       400:
 *         description: Validation error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.post(secure("/"), fusionAuth, userController.createUser);
credentialHint(router, GROUP, "POST", "/");

/**
 * @swagger
 * /users/{id}/{apiusername}/{apipassword}/{token}:
 *   get:
 *     summary: Get a user by ID
 *     tags: [Users]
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
 *         description: User found
 *       404:
 *         description: User not found
 *       400:
 *         description: Invalid ID
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.get(secure("/:id"), fusionAuth, userController.getUserById);
credentialHint(router, GROUP, "GET", "/:id");

/**
 * @swagger
 * /users/{id}/{apiusername}/{apipassword}/{token}:
 *   put:
 *     summary: Update a user
 *     tags: [Users]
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
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       200:
 *         description: User updated
 *       404:
 *         description: User not found
 *       400:
 *         description: Validation error
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.put(secure("/:id"), fusionAuth, userController.updateUser);
credentialHint(router, GROUP, "PUT", "/:id");

/**
 * @swagger
 * /users/{id}/{apiusername}/{apipassword}/{token}:
 *   delete:
 *     summary: Delete a user
 *     tags: [Users]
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
 *         description: User deleted
 *       404:
 *         description: User not found
 *       400:
 *         description: Invalid ID
 *       401:
 *         $ref: '#/components/responses/FusionUnauthorized'
 */
router.delete(secure("/:id"), fusionAuth, userController.deleteUser);
credentialHint(router, GROUP, "DELETE", "/:id");

module.exports = router;
