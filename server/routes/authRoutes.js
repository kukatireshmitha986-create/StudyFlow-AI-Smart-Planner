
const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  updateProfile
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

// POST /api/auth/register
router.post("/register", registerUser);

// POST /api/auth/login
router.post("/login", loginUser);

// PUT /api/auth/profile
router.put("/profile", protect, updateProfile);

module.exports = router;
