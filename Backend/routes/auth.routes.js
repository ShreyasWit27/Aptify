const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const {
  registerValidation,
  loginValidation,
} = require("../utils/auth.validation");
const { authLimiter } = require("../middlewares/rateLimit.middleware");

router.post("/register", authLimiter, registerValidation, authController.register);
router.post("/login", authLimiter, loginValidation, authController.login);
router.post("/google", authLimiter, authController.googleLogin);
router.post("/logout", authController.logout);
router.get("/me", authMiddleware, authController.getMe);

module.exports = router;
