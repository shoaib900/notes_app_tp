const router = require("express").Router();
const {SignupValidation,LoginValidation} = require("../Middlewares/authMiddleware")
const {Signup,Login} = require("../Controller/authController");

router.post("/signup",SignupValidation, Signup);
router.post("/login", LoginValidation,Login);

module.exports = router;