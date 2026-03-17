const express = require("express");
const router = express.Router();
const { getOverview, getActivity, getRegions } = require("../controllers/dashboard.controller");
const { protect } = require("../middleware/auth.middleware");

// All dashboard routes are protected
router.use(protect);

// GET /api/dashboard/overview
router.get("/overview", getOverview);

// GET /api/dashboard/activity
router.get("/activity", getActivity);

// GET /api/dashboard/regions
router.get("/regions", getRegions);

module.exports = router;
