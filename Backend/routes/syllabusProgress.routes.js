const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/auth.middleware");
const {
  getSyllabusProgress,
  toggleSyllabusTopic,
} = require("../controllers/syllabusProgress.controller");

router.get("/", authMiddleware, getSyllabusProgress);
router.post("/toggle", authMiddleware, toggleSyllabusTopic);

module.exports = router;
