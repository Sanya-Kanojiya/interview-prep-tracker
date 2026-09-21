const express = require("express");
const router = express.Router();

// ✅ ADD THIS (middleware import)
const protect = require("../middleware/authMiddleware");

// ✅ IMPORT EVERYTHING FROM CONTROLLER
const {
  registerUser,
  loginUser,
  getProfile,
} = require("../controllers/authController");

// Routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected route
router.get("/profile", protect, getProfile);

module.exports = router; 