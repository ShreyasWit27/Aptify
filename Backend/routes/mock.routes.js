const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth.middleware");
const adminMiddleware = require("../middlewares/admin.middleware");
const {
  getCompanies,
  getCompanyById,
  generateMock,
  startMock,
  submitMock,
  getMockResult,
  getMockHistory,
  getAdminSections,
  updateAdminMockConfig,
  upsertAdminMockConfig,
} = require("../controllers/mock.controller");
const { cacheMiddleware } = require("../middlewares/cache.middleware");

// ── Public ────────────────────────────────────────────────────
router.get("/companies", cacheMiddleware(300), getCompanies);
router.get("/companies/:companyId", getCompanyById);

// ── Admin Test Structure Configuration ────────────────────────
router.get("/admin/sections", auth, adminMiddleware, getAdminSections);
router.post("/admin/config", auth, adminMiddleware, upsertAdminMockConfig);
router.put("/admin/config/:mockConfigId", auth, adminMiddleware, updateAdminMockConfig);

// ── Authenticated User Mock Flow ──────────────────────────────
router.get("/history", auth, getMockHistory);
router.post("/generate", auth, generateMock);
router.get("/:mockAttemptId/start", auth, startMock);
router.post("/:mockAttemptId/submit", auth, submitMock);
router.get("/:mockAttemptId/result", auth, getMockResult);

module.exports = router;
