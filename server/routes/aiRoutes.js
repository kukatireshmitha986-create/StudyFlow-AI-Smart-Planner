
const express = require("express");
const router = express.Router();

const { getStudyAnalytics } = require("../controllers/aiController");
const { protect } = require("../middleware/authMiddleware");

// Protected personalized analytics endpoint
router.get("/analytics", protect, getStudyAnalytics);

module.exports = router;
