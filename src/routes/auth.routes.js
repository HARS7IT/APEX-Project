const express = require("express");
const router = express.Router();
const { register, login, getMe, updateProfile } = require("../controllers/auth.controller");
const { protect } = require("../middleware/auth.middleware");

// POST /api/auth/register
router.post("/register", register);

// POST /api/auth/login
router.post("/login", login);

// GET /api/auth/me  (protected)
router.get("/me", protect, getMe);

// PATCH /api/auth/me  (protected)
router.patch("/me", protect, updateProfile);

module.exports = router;
