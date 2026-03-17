// Simulates real-time metrics — replace with actual DB/monitoring queries

// ── Helpers ───────────────────────────────────────────
const randomFloat = (min, max, decimals = 2) =>
  parseFloat((Math.random() * (max - min) + min).toFixed(decimals));

const randomInt = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const generateChartPoints = (count, min, max, trend = "up") => {
  const points = [];
  let current = randomInt(min, max);
  for (let i = 0; i < count; i++) {
    const delta = randomInt(-5, trend === "up" ? 10 : 5);
    current = Math.max(min, Math.min(max, current + delta));
    points.push(current);
  }
  return points;
};

// ── Controllers ───────────────────────────────────────

// GET /api/metrics/live
const getLiveMetrics = (req, res) => {
  res.json({
    success: true,
    data: {
      responseTime: `${randomFloat(0.08, 0.15, 2)}ms`,
      reliability: `${randomFloat(99.97, 99.99, 2)}%`,
      performanceBoost: `+${randomInt(44, 49)}%`,
      systemLoad: randomInt(78, 96),
      activeConnections: randomInt(12400, 15800),
      requestsPerSecond: randomInt(4200, 5800),
      errorRate: `${randomFloat(0.001, 0.01, 3)}%`,
      timestamp: new Date().toISOString(),
    },
  });
};

// GET /api/metrics/chart?period=24h|7d|30d
const getChartData = (req, res) => {
  const period = req.query.period || "24h";

  const configs = {
    "24h": { count: 24, labels: Array.from({ length: 24 }, (_, i) => `${i}:00`) },
    "7d":  { count: 7,  labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] },
    "30d": { count: 30, labels: Array.from({ length: 30 }, (_, i) => `Day ${i + 1}`) },
  };

  const config = configs[period] || configs["24h"];

  res.json({
    success: true,
    data: {
      period,
      labels: config.labels,
      throughput: generateChartPoints(config.count, 3000, 6000, "up"),
      successRate: generateChartPoints(config.count, 98, 100, "up"),
      latency: generateChartPoints(config.count, 1, 5, "down"),
      errors: generateChartPoints(config.count, 0, 12, "down"),
    },
  });
};

// GET /api/metrics/summary
const getSummary = (req, res) => {
  res.json({
    success: true,
    data: {
      stats: [
        { label: "Response Time", value: "0.1ms", change: "-12%", trend: "down_good" },
        { label: "Reliability",   value: "99.99%", change: "+0.01%", trend: "up_good" },
        { label: "Performance",   value: "+47%",  change: "+3%",  trend: "up_good" },
        { label: "AI Monitoring", value: "24/7",  change: "active", trend: "stable" },
      ],
      uptime: {
        last30days: "99.99%",
        last90days: "99.97%",
        allTime: "99.95%",
      },
      regions: [
        { name: "US East",    latency: "0.08ms", status: "healthy" },
        { name: "EU West",    latency: "0.11ms", status: "healthy" },
        { name: "AP South",   latency: "0.14ms", status: "healthy" },
        { name: "US West",    latency: "0.09ms", status: "healthy" },
      ],
    },
  });
};

module.exports = { getLiveMetrics, getChartData, getSummary };
