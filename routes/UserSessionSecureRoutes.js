// routes/UserSessionSecureRoutes.js — port of SecurityControllers/Z2UsersessionController.cs
// (UsersessionEndpoints), mounted at "/api/Usersession" (server.js). Kept separate from the plain,
// always-open routes/UserSessionRoutes.js (still mounted at "/usersessions" for back-compat) since this
// controller's own "no credentials" routes answer a 1002 hint instead of open data - one shared router can't
// have GET / behave two different ways depending on which base path reached it.
//
// URL shape note: this controller's secure routes are literally "<path>/secure/{apiusername}/{apipassword}/{token}"
// (a literal "secure" segment before the creds), not the usual middleware/fusionAuth.js secure() shape
// (creds appended directly with no "secure" segment) every other Audit/Security route in this app uses - that
// helper isn't used for path-building here, only its fusionAuth middleware (which just reads
// req.params.apiusername/apipassword/token, so it works regardless of the surrounding path).
const express = require("express");
const router = express.Router();
const { objectIdParam } = require("../middleware/validateParams");
const { fusionAuth } = require("../middleware/fusionAuth");
const controller = require("../controllers/UserSessionController");

router.param("id", objectIdParam);

router.get("/diagnostic", controller.diagnostic);

router.get("/", controller.getAllNoToken);
router.get("/secure/:apiusername/:apipassword/:token", fusionAuth, controller.getAllSecure);

router.get("/user/:userId", controller.getByUserIdNoToken);
router.get("/user/:userId/secure/:apiusername/:apipassword/:token", fusionAuth, controller.getByUserIdSecure);

router.get("/apisec-check/:userId/:checkUsername/:checkPassword/:checkToken", controller.apisecCheckNoToken);
router.get(
  "/apisec-check/:userId/:checkUsername/:checkPassword/:checkToken/secure/:apiusername/:apipassword/:token",
  fusionAuth,
  controller.apisecCheckSecure
);

router.get("/:id", controller.getByIdNoToken);
router.get("/:id/secure/:apiusername/:apipassword/:token", fusionAuth, controller.getByIdSecure);

// Plain PUT: auth is the ?UserToken= check inside the handler itself, not fusionAuth.
router.put("/:id", controller.putOwnToken);
router.put("/:id/secure/:apiusername/:apipassword/:token", fusionAuth, controller.putSecure);

// Plain POST: this is where a token is born, so it can't require one - gated by OPEN_SESSION_USER_IDS instead.
router.post("/:userId", controller.signInOpen);
router.post("/:userId/secure/:apiusername/:apipassword/:token", fusionAuth, controller.signInSecure);

router.delete("/:id", controller.deleteNoToken);
router.delete("/:id/secure/:apiusername/:apipassword/:token", fusionAuth, controller.deleteSecure);

module.exports = router;
