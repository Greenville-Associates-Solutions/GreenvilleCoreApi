// Business/routes/empauth.controller.js — port of NewEmpAuth's MapEmpAuthEndpoints, "/api/EmpAuth".
// Not FusionAuth-secured, matching the C# source (plain public login/signup endpoints).
const express = require("express");
const router = express.Router();
const controller = require("../controllers/empauth.controller");

/**
 * @swagger
 * /api/EmpAuth/login:
 *   post:
 *     summary: Legacy employee login, no captcha (port of NewEmpAuth POST /login)
 *     tags: [EmpAuth]
 *     requestBody: { required: true, content: { application/json: { schema: { type: object, properties: { username: { type: string }, plainPassword: { type: string } } } } } }
 *     responses: { 200: { description: OK }, 400: { description: Bad request } }
 * /api/EmpAuth/loginSecure:
 *   post:
 *     summary: Employee login; requires a turnstileToken first (port of NewEmpAuth POST /loginSecure)
 *     tags: [EmpAuth]
 *     requestBody: { required: true, content: { application/json: { schema: { type: object, properties: { username: { type: string }, plainPassword: { type: string }, turnstileToken: { type: string } } } } } }
 *     responses: { 200: { description: OK }, 400: { description: Bad request } }
 * /api/EmpAuth/signup:
 *   post:
 *     summary: Create an employee account (port of NewEmpAuth POST /signup)
 *     tags: [EmpAuth]
 *     requestBody: { required: true, content: { application/json: { schema: { type: object, properties: { firstname: { type: string }, lastname: { type: string }, username: { type: string }, email: { type: string }, plainPassword: { type: string } } } } } }
 *     responses: { 201: { description: Created }, 400: { description: Bad request } }
 * /api/EmpAuth/getidfromusername:
 *   get:
 *     summary: Look up an employee's id by username (port of NewEmpAuth GET /getidfromusername)
 *     tags: [EmpAuth]
 *     parameters: [{ in: query, name: username, required: true, schema: { type: string } }]
 *     responses: { 200: { description: OK }, 400: { description: Bad request }, 404: { description: Not found } }
 */
router.post("/login", controller.login);
router.post("/loginSecure", controller.loginSecure);
router.post("/signup", controller.signup);
router.get("/getidfromusername", controller.getIdFromUsername);

module.exports = router;
