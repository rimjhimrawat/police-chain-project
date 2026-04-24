const express = require("express");
const router = express.Router();
const caseController = require("../controllers/caseController");
const { authMiddleware, requireRole } = require("../middleware/authMiddleware");

// Public routes (no auth required)
router.get("/", caseController.getAllCases);
router.get("/:id", caseController.getCaseById);
router.get("/:id/verify", caseController.verifyCase);

// Protected routes (auth required)
router.post("/file", authMiddleware, caseController.fileCase);

// Update case status (Officer/Admin only)
router.put(
  "/:id/status",
  authMiddleware,
  requireRole(["officer", "admin"]),
  caseController.updateCaseStatus
);

// Assign officer to case (Admin only)
router.put(
  "/:id/assign",
  authMiddleware,
  requireRole(["admin"]),
  caseController.assignOfficer
);

// Add evidence to a case (Officer/Admin only)
router.post(
  "/:id/evidence",
  authMiddleware,
  requireRole(["officer", "admin"]),
  caseController.addEvidence
);

module.exports = router;
