const express = require("express");
const router = express.Router();
const { getPlans, getPlanById, checkout } = require("../controllers/pricing.controller");

// GET /api/pricing/plans
router.get("/plans", getPlans);

// GET /api/pricing/plans/:id
router.get("/plans/:id", getPlanById);

// POST /api/pricing/checkout
router.post("/checkout", checkout);

module.exports = router;
