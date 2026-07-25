const Express = require("express");
const router = Express.Router();
const userController = require("../controllers/userController.js");

router
  .route("/signup")
  .get(userController.signupGet)
  .post(userController.signupPost);

router
  .route("/login")
  .get(userController.loginGet)
  .post(userController.loginPost);

router.get("/logout", userController.logout);

module.exports = router;
