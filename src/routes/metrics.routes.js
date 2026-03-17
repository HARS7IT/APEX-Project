const express = require("express");
const router = express.Router();
const { getLiveMetrics, getChartData, getSummary } = require("../controllers/metrics.controller");

// GET /api/metrics/live
router.get("/live", getLiveMetrics);

// GET /api/metrics/chart?period=24h|7d|30d
router.get("/chart", getChartData);

// GET /api/metrics/summary
router.get("/summary", getSummary);

module.exports = router;
